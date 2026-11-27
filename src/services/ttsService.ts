export interface VoiceOption {
  id: string
  label: string
  engine: 'kokoro' | 'speechSynthesis'
  voiceKey: string
  locale: string
}

export const KOKORO_VOICES: VoiceOption[] = [
  {
    id: 'kokoro:af_heart',
    label: 'Heart · Teacher Female (Neural)',
    engine: 'kokoro',
    voiceKey: 'af_heart',
    locale: 'en-US',
  },
  {
    id: 'kokoro:bf_emma',
    label: 'Emma · Clear British Female (Neural)',
    engine: 'kokoro',
    voiceKey: 'bf_emma',
    locale: 'en-GB',
  },
  {
    id: 'kokoro:af_bella',
    label: 'Bella · Warm Female (Neural)',
    engine: 'kokoro',
    voiceKey: 'af_bella',
    locale: 'en-US',
  },
]

const MAX_CACHE_ENTRIES = 300
const AUDIO_CACHE_NAME = 'composehub-tts-audio-v1'

function hashKey(input: string): string {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(36) + '-' + input.length
}

/**
 * Finds a genuine Neerja voice if exposed by the browser (e.g. Microsoft Edge
 * Read Aloud exposes "Microsoft Neerja Online (Natural) - English (India)").
 */
export function findNeerjaSystemVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  return (
    voices.find((v) => /neerja/i.test(v.name) && /en[-_]?in/i.test(v.lang)) ??
    voices.find((v) => /neerja/i.test(v.name)) ??
    null
  )
}

/**
 * Ranks available browser SpeechSynthesis voices, preferring Indian English
 * female natural voices when falling back to Web Speech API.
 */
export function selectBestSystemVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  if (voices.length === 0) return null

  const neerja = findNeerjaSystemVoice()
  if (neerja) return neerja

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    let score = 0
    const name = v.name.toLowerCase()
    const lang = v.lang.toLowerCase()

    if (lang === 'en-in' || lang === 'en_in') score += 50
    else if (lang.startsWith('en-gb') || lang.startsWith('en-us')) score += 20
    else if (lang.startsWith('en')) score += 10
    else return -1

    if (/natural|neural|online|enhanced|premium/.test(name)) score += 30
    if (/female|woman|veena|sangeeta|heera|raveena|aditi|kajal|samantha|karen|serena|kate|jenny|aria/.test(name)) {
      score += 20
    }
    if (/male|daniel|rishi|alex|fred|jorge|thomas/.test(name)) score -= 15
    return score
  }

  let best: SpeechSynthesisVoice | null = null
  let bestScore = -1
  for (const v of voices) {
    const s = scoreVoice(v)
    if (s > bestScore) {
      bestScore = s
      best = v
    }
  }
  return best
}

/**
 * Finds any Indian English (en-IN) voice exposed by the browser/OS
 * (e.g. Google English India, macOS Veena, or Windows Heera).
 */
export function findIndianEnglishSystemVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  const enInVoices = voices.filter((v) => /en[-_]?in/i.test(v.lang))
  if (enInVoices.length === 0) return null
  return (
    enInVoices.find((v) => /neerja/i.test(v.name)) ??
    enInVoices.find((v) => /female|veena|sangeeta|heera|aditi|kajal|google/i.test(v.name)) ??
    enInVoices[0]
  )
}

export function getAvailableVoiceOptions(): VoiceOption[] {
  const options: VoiceOption[] = []
  const neerja = findNeerjaSystemVoice()
  if (neerja) {
    options.push({
      id: 'system:neerja',
      label: `Neerja · English India (${neerja.localService ? 'Local' : 'Edge Natural'})`,
      engine: 'speechSynthesis',
      voiceKey: neerja.name,
      locale: 'en-IN',
    })
  } else {
    const enInVoice = findIndianEnglishSystemVoice()
    if (enInVoice) {
      options.push({
        id: 'system:en-in',
        label: `Indian English · ${enInVoice.name.replace(/\s*\(.*?\)\s*/g, '').trim()}`,
        engine: 'speechSynthesis',
        voiceKey: enInVoice.name,
        locale: 'en-IN',
      })
    }
  }
  options.push(...KOKORO_VOICES)

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    options.push({
      id: 'system:auto',
      label: 'System Voice (Offline Fallback)',
      engine: 'speechSynthesis',
      voiceKey: 'auto',
      locale: 'en',
    })
  }
  return options
}

export function getDefaultVoiceId(): string {
  const neerja = findNeerjaSystemVoice()
  if (neerja) return 'system:neerja'
  return 'kokoro:af_heart'
}

interface QueuedJob {
  text: string
  voiceKey: string
  speed: number
  cacheKey: string
  priority: 'high' | 'background'
  scopeId?: string
  resolve: (url: string) => void
  reject: (err: Error) => void
}

class TTSService {
  private worker: Worker | null = null
  private requestId = 0
  private activeRequest: { id: number; job: QueuedJob } | null = null
  private pumping = false
  private highQueue: QueuedJob[] = []
  private bgQueue: QueuedJob[] = []
  private audioCache = new Map<string, string>()
  private inflightByKey = new Map<string, Promise<string>>()
  private progressListeners = new Set<(progress: number | null, status: string) => void>()
  private warmedUp = false

  private ensureWorker(): Worker {
    if (this.worker) return this.worker

    this.worker = new Worker(new URL('../workers/ttsWorker.ts', import.meta.url), {
      type: 'module',
    })

    this.worker.onmessage = (event: MessageEvent) => {
      const msg = event.data
      if (msg.type === 'progress') {
        const pct = typeof msg.progress === 'number' ? msg.progress : null
        this.progressListeners.forEach((cb) => cb(pct, msg.status || 'loading'))
        return
      }
      if (msg.type === 'ready') {
        this.progressListeners.forEach((cb) => cb(100, 'ready'))
        return
      }
      if (msg.type === 'audio' && typeof msg.id === 'number') {
        const active = this.activeRequest
        if (active && active.id === msg.id) {
          const { job } = active
          this.activeRequest = null
          const blob = msg.blob as Blob
          const url = URL.createObjectURL(blob)
          this.setCachedUrl(job.cacheKey, url)
          void this.persistBlob(job.cacheKey, blob)
          this.inflightByKey.delete(job.cacheKey)
          job.resolve(url)
          this.pumpQueue()
        }
        return
      }
      if (msg.type === 'error' && typeof msg.id === 'number') {
        const active = this.activeRequest
        if (active && active.id === msg.id) {
          const { job } = active
          this.activeRequest = null
          this.inflightByKey.delete(job.cacheKey)
          job.reject(new Error(msg.message || 'TTS synthesis failed'))
          this.pumpQueue()
        }
      }
    }

    this.worker.onerror = (err) => {
      const error = new Error(err.message || 'TTS worker error')
      if (this.activeRequest) {
        const { job } = this.activeRequest
        this.activeRequest = null
        this.inflightByKey.delete(job.cacheKey)
        job.reject(error)
      }
      for (const job of [...this.highQueue, ...this.bgQueue]) {
        this.inflightByKey.delete(job.cacheKey)
        job.reject(error)
      }
      this.highQueue = []
      this.bgQueue = []
    }

    return this.worker
  }

  private async getPersistedUrl(key: string): Promise<string | null> {
    if (typeof caches === 'undefined') return null
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME)
      const res = await cache.match(`https://composehub.local/tts/${hashKey(key)}`)
      if (!res) return null
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      this.setCachedUrl(key, url)
      return url
    } catch {
      return null
    }
  }

  private async persistBlob(key: string, blob: Blob) {
    if (typeof caches === 'undefined') return
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME)
      await cache.put(
        `https://composehub.local/tts/${hashKey(key)}`,
        new Response(blob, { headers: { 'Content-Type': 'audio/wav' } })
      )
    } catch {
      // Ignore quota/cache errors
    }
  }

  private pumpQueue() {
    if (this.activeRequest || this.pumping) return
    const nextJob = this.highQueue.shift() ?? this.bgQueue.shift()
    if (!nextJob) return

    // If cached in the meantime, resolve immediately and move to next
    const cached = this.audioCache.get(nextJob.cacheKey)
    if (cached) {
      this.inflightByKey.delete(nextJob.cacheKey)
      nextJob.resolve(cached)
      this.pumpQueue()
      return
    }

    this.pumping = true
    void this.getPersistedUrl(nextJob.cacheKey).then((persistedUrl) => {
      this.pumping = false
      if (persistedUrl) {
        this.inflightByKey.delete(nextJob.cacheKey)
        nextJob.resolve(persistedUrl)
        this.pumpQueue()
        return
      }

      const worker = this.ensureWorker()
      const id = ++this.requestId
      this.activeRequest = { id, job: nextJob }
      worker.postMessage({
        type: 'synthesize',
        id,
        text: nextJob.text,
        voice: nextJob.voiceKey,
        speed: nextJob.speed,
      })
    })
  }

  private setCachedUrl(key: string, url: string) {
    if (this.audioCache.has(key)) {
      const old = this.audioCache.get(key)!
      if (old !== url) URL.revokeObjectURL(old)
      this.audioCache.delete(key)
    }
    this.audioCache.set(key, url)
    while (this.audioCache.size > MAX_CACHE_ENTRIES) {
      const oldestKey = this.audioCache.keys().next().value
      if (!oldestKey) break
      const oldestUrl = this.audioCache.get(oldestKey)
      if (oldestUrl) URL.revokeObjectURL(oldestUrl)
      this.audioCache.delete(oldestKey)
    }
  }

  onProgress(cb: (progress: number | null, status: string) => void): () => void {
    this.progressListeners.add(cb)
    return () => this.progressListeners.delete(cb)
  }

  /**
   * Silently preloads the Kokoro model in the background Web Worker so
   * playback starts immediately when the user clicks Listen.
   */
  warmUp() {
    if (this.warmedUp) return
    this.warmedUp = true
    const worker = this.ensureWorker()
    worker.postMessage({ type: 'init' })
  }

  hasCached(text: string, voiceKey: string, speed = 1): boolean {
    const cacheKey = `${voiceKey}::${speed.toFixed(2)}::${text}`
    return this.audioCache.has(cacheKey)
  }

  /**
   * Cancels pending background pre-generation for other topics/scopes
   * without interrupting any active high-priority playback request.
   */
  clearBackgroundQueue(keepScopeId?: string) {
    this.bgQueue = this.bgQueue.filter((job) => {
      const keep = keepScopeId !== undefined && job.scopeId === keepScopeId
      if (!keep) {
        this.inflightByKey.delete(job.cacheKey)
      }
      return keep
    })
  }

  private enqueue(
    text: string,
    voiceKey: string,
    speed: number,
    priority: 'high' | 'background',
    scopeId?: string
  ): Promise<string> {
    const cacheKey = `${voiceKey}::${speed.toFixed(2)}::${text}`
    const cached = this.audioCache.get(cacheKey)
    if (cached) {
      this.audioCache.delete(cacheKey)
      this.audioCache.set(cacheKey, cached)
      return Promise.resolve(cached)
    }

    const existing = this.inflightByKey.get(cacheKey)
    if (existing) {
      // Promote background job to high-priority if user now needs it immediately
      if (priority === 'high') {
        const bgIdx = this.bgQueue.findIndex((j) => j.cacheKey === cacheKey)
        if (bgIdx !== -1) {
          const [promoted] = this.bgQueue.splice(bgIdx, 1)
          promoted.priority = 'high'
          this.highQueue.push(promoted)
        }
      }
      return existing
    }

    const promise = new Promise<string>((resolve, reject) => {
      const job: QueuedJob = {
        text,
        voiceKey,
        speed,
        cacheKey,
        priority,
        scopeId,
        resolve,
        reject,
      }
      if (priority === 'high') {
        this.highQueue.push(job)
      } else {
        this.bgQueue.push(job)
      }
      this.pumpQueue()
    })

    this.inflightByKey.set(cacheKey, promise)
    return promise
  }

  synthesizeKokoro(text: string, voiceKey: string, speed = 1): Promise<string> {
    return this.enqueue(text, voiceKey, speed, 'high')
  }

  prefetchKokoro(text: string, voiceKey: string, speed = 1, scopeId?: string) {
    void this.enqueue(text, voiceKey, speed, 'background', scopeId).catch(() => {
      // Ignore background prefetch failures
    })
  }

  /**
   * Queues an entire topic's chunks for continuous background synthesis
   * so students can listen non-stop without waiting between sections.
   */
  enqueueTopicBackground(texts: string[], voiceKey: string, scopeId: string) {
    this.clearBackgroundQueue(scopeId)
    for (const text of texts) {
      if (!this.hasCached(text, voiceKey, 1)) {
        this.prefetchKokoro(text, voiceKey, 1, scopeId)
      }
    }
  }
}

export const ttsService = new TTSService()
