import { useState, useCallback, useRef, useEffect } from 'react'
import { extractNarrationChunks, type NarrationChunk } from '../utils/ttsTextProcessor'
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
  const playChunkAtRef = useRef<(index: number, sessionId: number) => Promise<void>>(async () => {})

  const clearActiveHighlight = useCallback(() => {
    if (activeElementRef.current) {
      activeElementRef.current.classList.remove('tts-active')
      activeElementRef.current = null
    }
    chunksRef.current.forEach((c) => c.element.classList.remove('tts-active'))
  }, [])

  const clearTimersAndAudio = useCallback(() => {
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
  }, [hasWebSpeech])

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

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return
        chunk.element.classList.remove('tts-active')
        onChunkDone()
      }

      utterance.onerror = () => {
        if (sessionRef.current !== sessionId) return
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
      setState((prev) => ({ ...prev, loading: true, error: null }))

      try {
        // Synthesize at 1.0x and control playbackRate on Audio element for instant speed changes & cache hits
        const audioUrl = await ttsService.synthesizeKokoro(chunk.text, kokoroVoiceKey, 1)
        if (sessionRef.current !== sessionId) return

        // Pre-fetch next 2 chunks in background while current chunk plays
        const nextChunk = chunks[index + 1]
        if (nextChunk) {
          ttsService.prefetchKokoro(nextChunk.text, kokoroVoiceKey, 1)
        }
        const secondNextChunk = chunks[index + 2]
        if (secondNextChunk) {
          ttsService.prefetchKokoro(secondNextChunk.text, kokoroVoiceKey, 1)
        }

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
      } catch (err) {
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
    [clearActiveHighlight, speakWithWebSpeech]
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
  }, [state.playing, hasWebSpeech])

  const resume = useCallback(() => {
    if (!state.paused) return
    if (audioRef.current) {
      void audioRef.current.play()
      setState((prev) => ({ ...prev, paused: false, playing: true }))
    } else if (hasWebSpeech && window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setState((prev) => ({ ...prev, paused: false, playing: true }))
    } else {
      const sessionId = ++sessionRef.current
      setState((prev) => ({ ...prev, paused: false, playing: true }))
      void playChunkAt(currentIndexRef.current, sessionId)
    }
  }, [state.paused, hasWebSpeech, playChunkAt])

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
    if (chunks[0]) {
      ttsService.prefetchKokoro(chunks[0].text, selectedVoice.voiceKey, 1)
    }
    if (chunks[1]) {
      ttsService.prefetchKokoro(chunks[1].text, selectedVoice.voiceKey, 1)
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
