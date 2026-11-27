import { useState, useCallback, useRef, useEffect } from 'react'
import { extractNarrationChunks, type NarrationChunk } from '../utils/ttsTextProcessor'
import {
  getChunkWordSpans,
  pickWordAtRatio,
  highlightWordRange,
  clearWordHighlight,
  type WordSpan,
} from '../utils/ttsWordHighlighter'
import {
  ttsService,
  getAvailableVoiceOptions,
  getDefaultVoiceId,
  findNeerjaSystemVoice,
  findIndianEnglishSystemVoice,
  selectBestSystemVoice,
  type VoiceOption,
} from '../services/ttsService'

interface TTSState {
  playing: boolean
  paused: boolean
  loading: boolean
  loadProgress: number | null
  progress: number
  currentParagraph: number
  speed: number
  supported: boolean
  voiceId: string
  availableVoices: VoiceOption[]
  error: string | null
}

const VOICE_STORAGE_KEY = 'composehub:tts-voice'

function getInitialVoiceId(): string {
  if (typeof window === 'undefined') return 'kokoro:af_heart'
  const saved = localStorage.getItem(VOICE_STORAGE_KEY)
  const options = getAvailableVoiceOptions()
  if (saved && options.some((v) => v.id === saved)) return saved
  return getDefaultVoiceId()
}

export function useTTS() {
  const hasWebSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window
  const hasAudio = typeof window !== 'undefined' && typeof Audio !== 'undefined'

  const [state, setState] = useState<TTSState>(() => ({
    playing: false,
    paused: false,
    loading: false,
    loadProgress: null,
    progress: 0,
    currentParagraph: 0,
    speed: 1,
    supported: hasAudio || hasWebSpeech,
    voiceId: getInitialVoiceId(),
    availableVoices: getAvailableVoiceOptions(),
    error: null,
  }))

  const chunksRef = useRef<NarrationChunk[]>([])
  const currentIndexRef = useRef(0)
  const sessionRef = useRef(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const pauseTimerRef = useRef<number | null>(null)
  const speedRef = useRef(state.speed)
  const voiceIdRef = useRef(state.voiceId)
  const activeElementRef = useRef<HTMLElement | null>(null)
  const wordRafRef = useRef<number | null>(null)
  const activeWordsRef = useRef<WordSpan[]>([])
  const playChunkAtRef = useRef<(index: number, sessionId: number) => Promise<void>>(async () => {})

  const stopWordTracking = useCallback(() => {
    if (wordRafRef.current !== null) {
      cancelAnimationFrame(wordRafRef.current)
      wordRafRef.current = null
    }
  }, [])

  const startWordTracking = useCallback(
    (audio: HTMLAudioElement, chunk: NarrationChunk) => {
      stopWordTracking()
      const words = getChunkWordSpans(chunk.element, chunk.partIndex, chunk.partCount)
      activeWordsRef.current = words
      if (words.length === 0) return

      const tick = () => {
        if (audioRef.current !== audio || audio.paused || audio.ended) return
        const duration = audio.duration
        if (duration && Number.isFinite(duration) && duration > 0) {
          const word = pickWordAtRatio(words, audio.currentTime / duration)
          highlightWordRange(word?.range ?? null)
        }
        wordRafRef.current = requestAnimationFrame(tick)
      }

      wordRafRef.current = requestAnimationFrame(tick)
    },
    [stopWordTracking]
  )

  const clearActiveHighlight = useCallback(() => {
    stopWordTracking()
    clearWordHighlight()
    activeWordsRef.current = []
    if (activeElementRef.current) {
      activeElementRef.current.classList.remove('tts-active')
      activeElementRef.current = null
    }
    chunksRef.current.forEach((c) => c.element.classList.remove('tts-active'))
  }, [stopWordTracking])

  const clearTimersAndAudio = useCallback(() => {
    stopWordTracking()
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current)
      pauseTimerRef.current = null
    }
    if (audioRef.current) {
      audioRef.current.onended = null
      audioRef.current.onerror = null
      audioRef.current.pause()
      audioRef.current.src = ''
      audioRef.current = null
    }
    if (hasWebSpeech) {
      window.speechSynthesis.cancel()
    }
  }, [hasWebSpeech, stopWordTracking])

  // Subscribe to Kokoro model download/load progress
  useEffect(() => {
    return ttsService.onProgress((progress, status) => {
      setState((prev) => ({
        ...prev,
        loadProgress: status === 'ready' ? null : progress,
      }))
    })
  }, [])

  // Refresh available system voices when browser finishes loading them
  useEffect(() => {
    if (!hasWebSpeech) return
    const handleVoicesChanged = () => {
      const options = getAvailableVoiceOptions()
      setState((prev) => {
        const saved = localStorage.getItem(VOICE_STORAGE_KEY)
        const nextVoiceId =
          saved && options.some((v) => v.id === saved)
            ? saved
            : prev.voiceId === 'kokoro:af_heart' && findNeerjaSystemVoice()
              ? 'system:neerja'
              : prev.voiceId
        return {
          ...prev,
          availableVoices: options,
          voiceId: nextVoiceId,
        }
      })
    }
    window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged)
    }
  }, [hasWebSpeech])

  const speakWithWebSpeech = useCallback(
    (chunk: NarrationChunk, index: number, sessionId: number, onChunkDone: () => void) => {
      if (!hasWebSpeech) {
        setState((prev) => ({
          ...prev,
          playing: false,
          loading: false,
          error: 'Speech synthesis is not supported in this browser.',
        }))
        return
      }

      const utterance = new SpeechSynthesisUtterance(chunk.text)
      const voice =
        voiceIdRef.current === 'system:neerja'
          ? findNeerjaSystemVoice() ?? selectBestSystemVoice()
          : voiceIdRef.current === 'system:en-in'
            ? findIndianEnglishSystemVoice() ?? selectBestSystemVoice()
            : selectBestSystemVoice()

      if (voice) {
        utterance.voice = voice
        utterance.lang = voice.lang
      } else {
        utterance.lang = 'en-IN'
      }
      utterance.rate = speedRef.current
      utterance.pitch = 1.02
      utterance.volume = 1

      utterance.onstart = () => {
        if (sessionRef.current !== sessionId) return
        clearActiveHighlight()
        chunk.element.classList.add('tts-active')
        activeElementRef.current = chunk.element
        activeWordsRef.current = getChunkWordSpans(
          chunk.element,
          chunk.partIndex,
          chunk.partCount
        )
        const rect = chunk.element.getBoundingClientRect()
        if (rect.top < 90 || rect.bottom > window.innerHeight - 90) {
          chunk.element.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
        setState((prev) => ({
          ...prev,
          currentParagraph: index,
          playing: true,
          paused: false,
          loading: false,
        }))
      }

      utterance.onboundary = (event) => {
        if (sessionRef.current !== sessionId) return
        if (event.name === 'word' && chunk.text.length > 0 && activeWordsRef.current.length > 0) {
          const ratio = event.charIndex / chunk.text.length
          const word = pickWordAtRatio(activeWordsRef.current, ratio)
          highlightWordRange(word?.range ?? null)
        }
      }

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return
        clearWordHighlight()
        chunk.element.classList.remove('tts-active')
        onChunkDone()
      }

      utterance.onerror = () => {
        if (sessionRef.current !== sessionId) return
        clearWordHighlight()
        chunk.element.classList.remove('tts-active')
        onChunkDone()
      }

      window.speechSynthesis.speak(utterance)
    },
    [hasWebSpeech, clearActiveHighlight]
  )

  const playChunkAt = useCallback(
    async (index: number, sessionId: number) => {
      if (sessionRef.current !== sessionId) return
      const chunks = chunksRef.current

      if (index >= chunks.length) {
        clearActiveHighlight()
        setState((prev) => ({
          ...prev,
          playing: false,
          paused: false,
          loading: false,
          progress: 100,
        }))
        return
      }

      currentIndexRef.current = index
      const chunk = chunks[index]
      const selectedVoice =
        getAvailableVoiceOptions().find((v) => v.id === voiceIdRef.current) ??
        getAvailableVoiceOptions()[0]

      const scheduleNext = () => {
        if (sessionRef.current !== sessionId) return
        const progress = ((index + 1) / chunks.length) * 100
        setState((prev) => ({ ...prev, progress }))
        pauseTimerRef.current = window.setTimeout(() => {
          void playChunkAtRef.current(index + 1, sessionId)
        }, chunk.pauseAfterMs)
      }

      if (selectedVoice?.engine === 'speechSynthesis') {
        speakWithWebSpeech(chunk, index, sessionId, scheduleNext)
        return
      }

      // Primary Neural Engine: Kokoro-82M running locally in Web Worker
      const kokoroVoiceKey = selectedVoice?.voiceKey || 'af_heart'
      const isCached = ttsService.hasCached(chunk.text, kokoroVoiceKey, 1)
      let loadingDelayTimer: number | null = null
      if (!isCached) {
        // Debounce loading indicator (400ms) so fast transitions never flash "Preparing…"
        loadingDelayTimer = window.setTimeout(() => {
          if (sessionRef.current === sessionId) {
            setState((prev) => ({ ...prev, loading: true, error: null }))
          }
        }, 400)
      }

      try {
        // Ensure remaining chunks of this topic are queued in background
        const remainingTexts = chunks.slice(index + 1).map((c) => c.text)
        ttsService.enqueueTopicBackground(remainingTexts, kokoroVoiceKey, `session-${sessionId}`)

        // Synthesize at 1.0x and control playbackRate on Audio element for instant speed changes & cache hits
        const audioUrl = await ttsService.synthesizeKokoro(chunk.text, kokoroVoiceKey, 1)
        if (loadingDelayTimer !== null) window.clearTimeout(loadingDelayTimer)
        if (sessionRef.current !== sessionId) return

        const audio = new Audio(audioUrl)
        audio.playbackRate = speedRef.current
        audioRef.current = audio

        audio.onended = () => {
          if (sessionRef.current !== sessionId) return
          chunk.element.classList.remove('tts-active')
          scheduleNext()
        }

        audio.onerror = () => {
          if (sessionRef.current !== sessionId) return
          chunk.element.classList.remove('tts-active')
          scheduleNext()
        }

        clearActiveHighlight()
        chunk.element.classList.add('tts-active')
        activeElementRef.current = chunk.element
        const rect = chunk.element.getBoundingClientRect()
        if (rect.top < 90 || rect.bottom > window.innerHeight - 90) {
          chunk.element.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }

        setState((prev) => ({
          ...prev,
          currentParagraph: index,
          playing: true,
          paused: false,
          loading: false,
          loadProgress: null,
        }))

        await audio.play()
        startWordTracking(audio, chunk)
      } catch (err) {
        if (loadingDelayTimer !== null) window.clearTimeout(loadingDelayTimer)
        if (sessionRef.current !== sessionId) return
        console.warn('Kokoro TTS unavailable, falling back to browser speechSynthesis:', err)
        setState((prev) => ({
          ...prev,
          loading: false,
          loadProgress: null,
          error: 'Using system voice fallback',
        }))
        speakWithWebSpeech(chunk, index, sessionId, scheduleNext)
      }
    },
    [clearActiveHighlight, speakWithWebSpeech, startWordTracking]
  )

  useEffect(() => {
    playChunkAtRef.current = playChunkAt
  }, [playChunkAt])

  const play = useCallback(
    (target: HTMLElement | HTMLElement[], startIndex = 0) => {
      if (!state.supported) return

      sessionRef.current += 1
      const sessionId = sessionRef.current
      clearTimersAndAudio()
      clearActiveHighlight()

      let chunks: NarrationChunk[]
      if (Array.isArray(target)) {
        chunks = target
          .map((el, i) => ({
            id: `el-${i}`,
            text: (el.textContent || '').trim(),
            rawText: (el.textContent || '').trim(),
            element: el,
            isHeading: /^H[1-4]$/.test(el.tagName),
            pauseAfterMs: 300,
            partIndex: 0,
            partCount: 1,
          }))
          .filter((c) => c.text.length > 0)
      } else {
        chunks = extractNarrationChunks(target)
      }

      if (chunks.length === 0) return

      chunksRef.current = chunks
      const safeIndex = Math.max(0, Math.min(startIndex, chunks.length - 1))
      currentIndexRef.current = safeIndex

      setState((prev) => ({
        ...prev,
        playing: true,
        paused: false,
        progress: (safeIndex / chunks.length) * 100,
        currentParagraph: safeIndex,
        error: null,
      }))

      void playChunkAt(safeIndex, sessionId)
    },
    [state.supported, clearTimersAndAudio, clearActiveHighlight, playChunkAt]
  )

  const pause = useCallback(() => {
    if (!state.playing) return
    stopWordTracking()
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current)
      pauseTimerRef.current = null
    }
    if (audioRef.current) {
      audioRef.current.pause()
    } else if (hasWebSpeech) {
      window.speechSynthesis.pause()
    }
    setState((prev) => ({ ...prev, paused: true, playing: false }))
  }, [state.playing, hasWebSpeech, stopWordTracking])

  const resume = useCallback(() => {
    if (!state.paused) return
    if (audioRef.current) {
      const currentChunk = chunksRef.current[currentIndexRef.current]
      void audioRef.current.play().then(() => {
        if (audioRef.current && currentChunk) {
          startWordTracking(audioRef.current, currentChunk)
        }
      })
      setState((prev) => ({ ...prev, paused: false, playing: true }))
    } else if (hasWebSpeech && window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setState((prev) => ({ ...prev, paused: false, playing: true }))
    } else {
      const sessionId = ++sessionRef.current
      setState((prev) => ({ ...prev, paused: false, playing: true }))
      void playChunkAt(currentIndexRef.current, sessionId)
    }
  }, [state.paused, hasWebSpeech, playChunkAt, startWordTracking])

  const stop = useCallback(() => {
    sessionRef.current += 1
    clearTimersAndAudio()
    clearActiveHighlight()
    setState((prev) => ({
      ...prev,
      playing: false,
      paused: false,
      loading: false,
      loadProgress: null,
      progress: 0,
      currentParagraph: 0,
    }))
  }, [clearTimersAndAudio, clearActiveHighlight])

  const skipForward = useCallback(() => {
    if (chunksRef.current.length === 0) return
    const nextIndex = Math.min(currentIndexRef.current + 1, chunksRef.current.length - 1)
    const sessionId = ++sessionRef.current
    clearTimersAndAudio()
    clearActiveHighlight()
    void playChunkAt(nextIndex, sessionId)
  }, [clearTimersAndAudio, clearActiveHighlight, playChunkAt])

  const skipBackward = useCallback(() => {
    if (chunksRef.current.length === 0) return
    const prevIndex = Math.max(currentIndexRef.current - 1, 0)
    const sessionId = ++sessionRef.current
    clearTimersAndAudio()
    clearActiveHighlight()
    void playChunkAt(prevIndex, sessionId)
  }, [clearTimersAndAudio, clearActiveHighlight, playChunkAt])

  const setSpeed = useCallback((speed: number) => {
    speedRef.current = speed
    setState((prev) => ({ ...prev, speed }))
    if (audioRef.current) {
      audioRef.current.playbackRate = speed
    }
  }, [])

  const setVoiceId = useCallback(
    (voiceId: string) => {
      voiceIdRef.current = voiceId
      localStorage.setItem(VOICE_STORAGE_KEY, voiceId)
      setState((prev) => ({ ...prev, voiceId, error: null }))

      if (state.playing || state.paused) {
        const sessionId = ++sessionRef.current
        clearTimersAndAudio()
        clearActiveHighlight()
        void playChunkAt(currentIndexRef.current, sessionId)
      }
    },
    [state.playing, state.paused, clearTimersAndAudio, clearActiveHighlight, playChunkAt]
  )

  const warmUp = useCallback((target: HTMLElement | null) => {
    if (!target) return
    const selectedVoice =
      getAvailableVoiceOptions().find((v) => v.id === voiceIdRef.current) ??
      getAvailableVoiceOptions()[0]
    if (selectedVoice?.engine !== 'kokoro') return

    ttsService.warmUp()
    const chunks = extractNarrationChunks(target)
    if (chunks.length > 0) {
      const scopeId = `warm-${window.location.hash || window.location.pathname}`
      ttsService.enqueueTopicBackground(
        chunks.map((c) => c.text),
        selectedVoice.voiceKey,
        scopeId
      )
    }
  }, [])

  useEffect(() => {
    return () => {
      sessionRef.current += 1
      clearTimersAndAudio()
      clearActiveHighlight()
    }
  }, [clearTimersAndAudio, clearActiveHighlight])

  return {
    ...state,
    play,
    pause,
    resume,
    stop,
    skipForward,
    skipBackward,
    setSpeed,
    setVoiceId,
    warmUp,
  }
}
