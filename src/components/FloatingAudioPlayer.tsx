import { useState, useRef, useEffect, useCallback } from 'react'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Loader2,
  GripVertical,
  Minimize2,
  Maximize2,
  X,
} from 'lucide-react'
import type { VoiceOption } from '../services/ttsService'

interface FloatingAudioPlayerProps {
  playing: boolean
  paused: boolean
  loading: boolean
  loadProgress: number | null
  progress: number
  speed: number
  voiceId: string
  availableVoices: VoiceOption[]
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onSkipBack: () => void
  onSkipForward: () => void
  onSpeedChange: (speed: number) => void
  onVoiceChange: (voiceId: string) => void
}

interface Position {
  x: number
  y: number
}

const POS_STORAGE_KEY = 'composehub:audio-widget-pos:v3'
const WIDTH_STORAGE_KEY = 'composehub:audio-widget-width'
const MARGIN = 12
const DEFAULT_WIDTH = 310
const MIN_WIDTH = 250
const MAX_WIDTH = 560

function clampWidth(width: number): number {
  if (typeof window === 'undefined') return DEFAULT_WIDTH
  const maxAllowed = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, window.innerWidth - MARGIN * 2))
  return Math.min(Math.max(MIN_WIDTH, width), maxAllowed)
}

function getInitialWidth(): number {
  if (typeof window === 'undefined') return DEFAULT_WIDTH
  try {
    const saved = localStorage.getItem(WIDTH_STORAGE_KEY)
    if (saved) {
      const parsed = Number(saved)
      if (!Number.isNaN(parsed) && parsed > 0) {
        return clampWidth(parsed)
      }
    }
  } catch {
    // Ignore storage errors
  }
  return clampWidth(DEFAULT_WIDTH)
}

function clampPosition(pos: Position, el: HTMLElement | null, fallbackWidth = DEFAULT_WIDTH): Position {
  if (typeof window === 'undefined') return pos
  const width = el?.offsetWidth || fallbackWidth
  const height = el?.offsetHeight || 96
  const maxX = Math.max(MARGIN, window.innerWidth - width - MARGIN)
  const maxY = Math.max(MARGIN, window.innerHeight - height - MARGIN)
  return {
    x: Math.min(Math.max(MARGIN, pos.x), maxX),
    y: Math.min(Math.max(MARGIN, pos.y), maxY),
  }
}

function getInitialPosition(initialWidth: number): Position {
  if (typeof window === 'undefined') return { x: 24, y: 24 }
  try {
    const saved = localStorage.getItem(POS_STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as Position
      if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
        return clampPosition(parsed, null, initialWidth)
      }
    }
  } catch {
    // Ignore storage errors
  }
  // Default: bottom-right
  const isMobile = window.innerWidth < 1024
  const bottomOffset = isMobile ? 76 : 20
  return {
    x: Math.max(MARGIN, window.innerWidth - initialWidth - 20),
    y: Math.max(MARGIN, window.innerHeight - 96 - bottomOffset),
  }
}

export function FloatingAudioPlayer({
  playing,
  paused,
  loading,
  loadProgress,
  progress,
  speed,
  voiceId,
  availableVoices,
  onPause,
  onResume,
  onStop,
  onSkipBack,
  onSkipForward,
  onSpeedChange,
  onVoiceChange,
}: FloatingAudioPlayerProps) {
  const [minimized, setMinimized] = useState(false)
  const [width, setWidth] = useState<number>(getInitialWidth)
  const [position, setPosition] = useState<Position>(() => getInitialPosition(getInitialWidth()))
  const [dragging, setDragging] = useState(false)
  const [resizing, setResizing] = useState(false)

  const containerRef = useRef<HTMLDivElement | null>(null)
  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 })
  const resizeStartRef = useRef<{ startX: number; startWidth: number }>({
    startX: 0,
    startWidth: DEFAULT_WIDTH,
  })

  const syncClamp = useCallback(() => {
    setWidth((prevW) => clampWidth(prevW))
    setPosition((prev) => clampPosition(prev, containerRef.current))
  }, [])

  // Re-clamp when toggling minimized/expanded, resizing width, or resizing window
  useEffect(() => {
    const raf = requestAnimationFrame(syncClamp)
    window.addEventListener('resize', syncClamp)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', syncClamp)
    }
  }, [minimized, width, syncClamp])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.preventDefault()
    const rect = containerRef.current?.getBoundingClientRect()
    dragOffsetRef.current = {
      dx: e.clientX - (rect?.left ?? position.x),
      dy: e.clientY - (rect?.top ?? position.y),
    }
    setDragging(true)
  }

  const handleResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.preventDefault()
    e.stopPropagation()
    resizeStartRef.current = {
      startX: e.clientX,
      startWidth: containerRef.current?.offsetWidth || width,
    }
    setResizing(true)
  }

  useEffect(() => {
    if (!dragging) return

    const onPointerMove = (e: PointerEvent) => {
      const next = clampPosition(
        {
          x: e.clientX - dragOffsetRef.current.dx,
          y: e.clientY - dragOffsetRef.current.dy,
        },
        containerRef.current,
        width
      )
      setPosition(next)
    }

    const onPointerUp = () => {
      setDragging(false)
      setPosition((latest) => {
        try {
          localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(latest))
        } catch {
          // Ignore storage errors
        }
        return latest
      })
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [dragging, width])

  useEffect(() => {
    if (!resizing) return

    const onPointerMove = (e: PointerEvent) => {
      const deltaX = e.clientX - resizeStartRef.current.startX
      const maxForPos = Math.min(MAX_WIDTH, window.innerWidth - position.x - MARGIN)
      const nextWidth = Math.min(
        Math.max(MIN_WIDTH, resizeStartRef.current.startWidth + deltaX),
        Math.max(MIN_WIDTH, maxForPos)
      )
      setWidth(nextWidth)
    }

    const onPointerUp = () => {
      setResizing(false)
      setWidth((latest) => {
        try {
          localStorage.setItem(WIDTH_STORAGE_KEY, String(latest))
        } catch {
          // Ignore storage errors
        }
        return latest
      })
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [resizing, position.x])

  const statusLabel = loading
    ? loadProgress !== null && loadProgress < 100
      ? `Loading (${loadProgress}%)`
      : 'Preparing…'
    : paused
      ? 'Paused'
      : 'Audio Guide'

  if (minimized) {
    return (
      <div
        ref={containerRef}
        style={{ left: position.x, top: position.y }}
        className={`fixed z-50 flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-[var(--color-bg-elevated)]/95 backdrop-blur-md border border-[var(--color-accent-ring)] shadow-[var(--shadow-lg)] select-none ${
          dragging ? 'cursor-grabbing scale-[1.02]' : ''
        }`}
        role="region"
        aria-label="Minimized audio guide player"
      >
        <div
          onPointerDown={handlePointerDown}
          className="flex items-center gap-1.5 pl-0.5 pr-1 py-0.5 cursor-grab active:cursor-grabbing touch-none text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
          title="Drag to move"
          aria-label="Drag audio player"
        >
          <GripVertical size={13} />
          {loading ? (
            <Loader2 size={12} className="animate-spin text-[var(--color-accent)]" />
          ) : (
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                playing ? 'bg-[var(--color-accent)] animate-pulse' : 'bg-[var(--color-fg-subtle)]'
              }`}
            />
          )}
          <span className="text-[11px] font-semibold text-[var(--color-accent)] whitespace-nowrap">
            {Math.round(progress)}%
          </span>
        </div>

        <button
          type="button"
          onClick={paused ? onResume : onPause}
          className="p-1 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] hover:opacity-90 transition-opacity"
          aria-label={paused ? 'Resume narration' : 'Pause narration'}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
        </button>

        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="p-1 rounded-full bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
          aria-label="Expand audio player"
          title="Expand"
        >
          <Maximize2 size={12} />
        </button>

        <button
          type="button"
          onClick={onStop}
          className="p-1 rounded-full bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
          aria-label="Stop and close audio player"
          title="Stop"
        >
          <X size={12} />
        </button>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      style={{ left: position.x, top: position.y, width }}
      className={`fixed z-50 rounded-xl bg-[var(--color-bg-elevated)]/95 backdrop-blur-md border border-[var(--color-accent-ring)] shadow-[var(--shadow-lg)] overflow-hidden transition-shadow ${
        dragging || resizing ? 'ring-2 ring-[var(--color-accent)]/40' : ''
      }`}
      role="region"
      aria-label="Text to speech player"
    >
      {/* Draggable Header Bar */}
      <div
        onPointerDown={handlePointerDown}
        className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 bg-[var(--color-bg-subtle)]/70 border-b border-[var(--color-border)] cursor-grab active:cursor-grabbing touch-none select-none"
        title="Drag to move anywhere"
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <GripVertical size={13} className="text-[var(--color-fg-subtle)] flex-shrink-0" />
          {loading && <Loader2 size={12} className="animate-spin text-[var(--color-accent)] flex-shrink-0" />}
          <span className="text-[11px] font-semibold text-[var(--color-accent)] truncate">
            {statusLabel}
          </span>
        </div>

        <div
          className="flex items-center gap-0.5"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <span className="text-[10px] font-mono text-[var(--color-fg-subtle)] mr-1">
            {Math.round(progress)}%
          </span>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="p-1 rounded hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
            aria-label="Minimize audio player"
            title="Minimize"
          >
            <Minimize2 size={12} />
          </button>
          <button
            type="button"
            onClick={onStop}
            className="p-1 rounded hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
            aria-label="Stop and close audio player"
            title="Close"
          >
            <X size={12} />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="h-1 bg-[var(--color-bg-subtle)] w-full overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-[var(--color-accent)] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Compact Controls */}
      <div className="px-2.5 py-2 pr-4 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            onClick={onSkipBack}
            className="p-1 rounded-md bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)] transition-colors"
            aria-label="Previous section"
            title="Previous section"
          >
            <SkipBack size={13} />
          </button>
          <button
            type="button"
            onClick={paused ? onResume : onPause}
            className="p-1.5 rounded-md bg-[var(--color-accent)] text-[var(--color-accent-fg)] hover:opacity-90 transition-opacity shadow-sm"
            aria-label={paused ? 'Resume narration' : 'Pause narration'}
            title={paused ? 'Resume' : 'Pause'}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
          <button
            type="button"
            onClick={onSkipForward}
            className="p-1 rounded-md bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)] transition-colors"
            aria-label="Next section"
            title="Next section"
          >
            <SkipForward size={13} />
          </button>
        </div>

        <div className="flex items-center gap-1 min-w-0 flex-1 justify-end">
          <label htmlFor="tts-voice" className="sr-only">
            Narration voice
          </label>
          <select
            id="tts-voice"
            value={voiceId}
            onChange={(e) => onVoiceChange(e.target.value)}
            className="px-1.5 py-1 rounded-md bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-[11px] text-[var(--color-fg)] min-w-0 flex-1 truncate"
            aria-label="Narration voice"
          >
            {availableVoices.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>

          <label htmlFor="tts-speed" className="sr-only">
            Playback speed
          </label>
          <select
            id="tts-speed"
            value={speed}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            className="px-1.5 py-1 rounded-md bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-[11px] font-mono text-[var(--color-fg)] flex-shrink-0"
          >
            <option value={0.75}>0.75x</option>
            <option value={0.9}>0.9x</option>
            <option value={1}>1x</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
        </div>
      </div>

      {/* Right-Edge / Bottom-Right Resize Handle */}
      <div
        onPointerDown={handleResizePointerDown}
        className="absolute top-0 right-0 bottom-0 w-2 cursor-ew-resize touch-none group flex items-end justify-end p-0.5"
        title="Drag to resize"
        aria-label="Resize audio player"
      >
        <span className="w-1.5 h-1.5 border-r-2 border-b-2 border-[var(--color-fg-subtle)]/60 group-hover:border-[var(--color-accent)] rounded-br-[2px]" />
      </div>
    </div>
  )
}
