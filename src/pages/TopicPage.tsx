import { useParams, Link } from 'react-router-dom'
import { useEffect, useState, useMemo } from 'react'
import { MDXProvider } from '@mdx-js/react'
import {
  Bookmark,
  CheckCircle2,
  Clock,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Home,
  Maximize2,
  X,
  Play,
  Pause,
  Loader2,
} from 'lucide-react'
import { useProgress } from '../contexts/ProgressContext'
import { useBookmarks } from '../contexts/BookmarkContext'
import { useLayout } from '../contexts/LayoutContext'
import { useTTS } from '../hooks/useTTS'
import { useReadingProgress } from '../hooks/useReadingProgress'
import { TableOfContents, type Heading } from '../components/TableOfContents'
import { MdxPre } from '../components/CodeBlock'
import { Callout, QuickCheck } from '../components/tutorial/Callout'
import { PhoneMockup } from '../components/tutorial/PhoneMockup'
import { ComposeDiagram } from '../components/tutorial/ComposeDiagram'
import {
  getAdjacentTopics,
  formatTitle,
  getModuleLabel,
  getDifficultyColor,
  getDifficultyLabel,
  type TopicMeta,
} from '../utils/content'
import { getOrderedModules, getTopicMdxModule } from '../utils/modules'

const mdxComponents = {
  pre: MdxPre,
  Callout,
  QuickCheck,
  PhoneMockup,
  ComposeDiagram,
}

export default function TopicPage() {
  const { slug } = useParams()
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeHeading, setActiveHeading] = useState<string>('')
  const [contentRef, setContentRef] = useState<HTMLElement | null>(null)

  const { isDone, mark } = useProgress()
  const { isBookmarked, toggle } = useBookmarks()
  const { setHasToc, focusMode, toggleFocusMode, exitFocusMode } = useLayout()
  const {
    play,
    pause,
    resume,
    stop,
    skipForward,
    skipBackward,
    setSpeed,
    setVoiceId,
    warmUp,
    playing,
    paused,
    loading: ttsLoading,
    loadProgress: ttsLoadProgress,
    progress: ttsProgress,
    speed,
    voiceId,
    availableVoices,
    supported: ttsSupported,
  } = useTTS()
  const { progress: readingProgress, showBackToTop, scrollToTop } = useReadingProgress()

  const allModules = useMemo(() => getOrderedModules(), [])
  const mdxMod = slug ? getTopicMdxModule(slug) : undefined
  const Comp = mdxMod?.default || null
  const meta: TopicMeta | null = useMemo(() => {
    if (!slug) return null
    if (mdxMod?.meta) return mdxMod.meta
    for (const mod of allModules) {
      const found = mod.topics.find((t) => t.slug === slug)
      if (found) return found
    }
    return null
  }, [slug, mdxMod, allModules])

  const { prev, next } = useMemo(
    () => getAdjacentTopics(allModules, slug || ''),
    [allModules, slug]
  )

  const moduleIndex = useMemo(() => {
    if (!meta) return 0
    return allModules.findIndex((m) => m.slug === meta.module) + 1
  }, [allModules, meta])

  // Scroll to top, update page title & stop TTS when changing topic
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    stop()
    if (meta?.title) {
      document.title = `${formatTitle(meta.title)} — ComposeHub`
    } else if (slug) {
      document.title = `${formatTitle(slug)} — ComposeHub`
    }
    return () => {
      document.title = 'ComposeHub — Android Jetpack Compose Tutorial'
    }
  }, [slug, meta, stop])

  // Extract headings for Table of Contents
  useEffect(() => {
    if (!contentRef) return
    const headingElements = contentRef.querySelectorAll('h2, h3, h4')
    const extracted: Heading[] = Array.from(headingElements).map((el, index) => {
      const rawText = el.textContent || ''
      const generatedId =
        el.id ||
        `${rawText
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}-${index}`
      if (!el.id) el.id = generatedId
      return {
        id: el.id,
        text: rawText,
        level: parseInt(el.tagName.charAt(1), 10),
      }
    })
    setHeadings(extracted)
    setActiveHeading(extracted[0]?.id || '')
    setHasToc(extracted.length > 0)

    return () => setHasToc(false)
  }, [contentRef, slug, setHasToc])

  // Pre-warm neural TTS model and first 2 chunks in the background after lesson settles
  useEffect(() => {
    if (!contentRef) return
    const timer = window.setTimeout(() => {
      warmUp(contentRef)
    }, 600)
    return () => window.clearTimeout(timer)
  }, [contentRef, slug, warmUp])

  // Track active heading in viewport
  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id)
          }
        })
      },
      { rootMargin: '-88px 0px -65% 0px', threshold: 0 }
    )

    headings.forEach((h) => {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  const handlePlayTTS = () => {
    if (contentRef) {
      play(contentRef)
    }
  }

  if (!slug) return null
  if (!Comp) return <TopicSkeleton />

  const done = isDone(slug)
  const bookmarked = isBookmarked(slug)

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--color-accent)] z-50 origin-left transition-transform duration-100"
        style={{ transform: `scaleX(${readingProgress / 100})` }}
        aria-hidden="true"
      />

      {/* Exit Focus Mode Button (top-right corner) */}
      {focusMode && (
        <button
          type="button"
          onClick={exitFocusMode}
          className="fixed top-4 right-4 sm:top-5 sm:right-6 z-50 w-10 h-10 rounded-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-[var(--color-bg-hover)] shadow-[var(--shadow-md)] flex items-center justify-center transition-colors"
          aria-label="Exit focus mode"
          title="Exit focus mode (Esc)"
        >
          <X size={18} />
        </button>
      )}

      <div
        className={`max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-8 flex gap-10 ${
          focusMode ? 'justify-center' : ''
        }`}
      >
        {/* Main Tutorial Column */}
        <article
          className={`flex-1 min-w-0 max-w-[var(--content-width)] ${
            focusMode ? 'mx-auto' : ''
          }`}
        >
          {/* Breadcrumb + Lesson Metadata Bar */}
          <div className="mb-6 space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-[var(--color-fg-muted)] flex-wrap"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-1 hover:text-[var(--color-accent)] transition-colors"
              >
                <Home size={12} />
                <span>Curriculum</span>
              </Link>
              <ChevronRight size={12} className="text-[var(--color-fg-subtle)]" />
              {meta && (
                <>
                  <span className="text-[var(--color-fg-muted)]">
                    {moduleIndex > 0 ? `${String(moduleIndex).padStart(2, '0')}. ` : ''}
                    {getModuleLabel(meta.module)}
                  </span>
                  <ChevronRight size={12} className="text-[var(--color-fg-subtle)]" />
                </>
              )}
              <span className="text-[var(--color-fg)] font-medium truncate">
                {meta ? formatTitle(meta.title) : formatTitle(slug)}
              </span>
            </nav>

            {/* Metadata + Quick Actions Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-2.5 flex-wrap">
                {meta && (
                  <>
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${getDifficultyColor(meta.difficulty)}1f`,
                        color: getDifficultyColor(meta.difficulty),
                      }}
                    >
                      {getDifficultyLabel(meta.difficulty)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-fg-muted)]">
                      <Clock size={13} />
                      {meta.estimatedMinutes} min read
                    </span>
                    {meta.interviewCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border border-[var(--color-border)]">
                        {meta.interviewCount} Interview Q&amp;As
                      </span>
                    )}
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                {ttsSupported && (
                  <button
                    type="button"
                    onClick={playing || paused || ttsLoading ? stop : handlePlayTTS}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      playing || paused || ttsLoading
                        ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                        : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)]'
                    }`}
                    aria-label={playing || paused || ttsLoading ? 'Stop audio narration' : 'Listen to lesson'}
                  >
                    {playing || paused || ttsLoading ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    <span>{playing || paused || ttsLoading ? 'Stop' : 'Listen'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggle(slug)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    bookmarked
                      ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)] border-[var(--color-accent-ring)]'
                      : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)]'
                  }`}
                  aria-pressed={bookmarked}
                >
                  <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                  <span>{bookmarked ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => mark(slug)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    done
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                      : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)]'
                  }`}
                  aria-pressed={done}
                >
                  <CheckCircle2 size={14} />
                  <span>{done ? 'Completed' : 'Complete'}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleFocusMode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    focusMode
                      ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)] border-[var(--color-accent-ring)]'
                      : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)]'
                  }`}
                  aria-pressed={focusMode}
                  aria-label={focusMode ? 'Exit focus mode' : 'Enter focus mode'}
                >
                  <Maximize2 size={14} />
                  <span>Focus</span>
                </button>
              </div>
            </div>
          </div>

          {/* Active Audio Player Bar (shown when TTS is playing, paused, or loading) */}
          {ttsSupported && (playing || paused || ttsLoading) && (
            <div
              className="mb-8 px-4 py-3 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-accent-ring)] shadow-[var(--shadow-sm)] flex items-center gap-3 flex-wrap"
              role="region"
              aria-label="Text to speech player"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)]">
                {ttsLoading && <Loader2 size={13} className="animate-spin" />}
                <span>
                  {ttsLoading
                    ? ttsLoadProgress !== null && ttsLoadProgress < 100
                      ? `Loading Voice (${ttsLoadProgress}%)`
                      : 'Preparing Audio…'
                    : 'Audio Guide'}
                </span>
              </span>
              <div
                className="flex-1 min-w-[100px] h-1.5 bg-[var(--color-bg-subtle)] rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={Math.round(ttsProgress)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-150"
                  style={{ width: `${ttsProgress}%` }}
                />
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={skipBackward}
                  className="p-1.5 rounded-md bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)]"
                  aria-label="Previous section"
                >
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  onClick={paused ? resume : pause}
                  className="p-1.5 rounded-md bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)]"
                  aria-label={paused ? 'Resume narration' : 'Pause narration'}
                >
                  {paused ? <Play size={14} /> : <Pause size={14} />}
                </button>
                <button
                  type="button"
                  onClick={skipForward}
                  className="p-1.5 rounded-md bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)]"
                  aria-label="Next section"
                >
                  <SkipForward size={14} />
                </button>
                <label htmlFor="tts-voice" className="sr-only">
                  Narration voice
                </label>
                <select
                  id="tts-voice"
                  value={voiceId}
                  onChange={(e) => setVoiceId(e.target.value)}
                  className="px-2 py-1 rounded-md bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-xs text-[var(--color-fg)] max-w-[185px] truncate"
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
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="px-2 py-1 rounded-md bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-fg)]"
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
          )}

          {/* MDX Tutorial Content */}
          <div ref={setContentRef} className="tutorial-prose min-w-0" role="article">
            <MDXProvider components={mdxComponents}>
              <Comp components={mdxComponents} />
            </MDXProvider>
          </div>

          {/* Lesson Completion Footer Card */}
          <div className="mt-12 p-5 rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--color-fg)]">
                {done ? 'Lesson completed!' : 'Finished reading this lesson?'}
              </p>
              <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">
                {done
                  ? 'Your progress is saved locally. Continue to the next lesson below.'
                  : 'Mark this topic complete to track your curriculum mastery.'}
              </p>
            </div>
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => toggle(slug)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  bookmarked
                    ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)] border-[var(--color-accent-ring)]'
                    : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg)] border-[var(--color-border)] hover:bg-[var(--color-bg-hover)]'
                }`}
              >
                <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                {bookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
              <button
                type="button"
                onClick={() => mark(slug)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  done
                    ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)] border border-[var(--color-accent-ring)]'
                    : 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] hover:bg-[var(--color-accent-hover)]'
                }`}
              >
                <CheckCircle2 size={15} />
                {done ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>

          {/* Previous / Next Tutorial Stepper */}
          <nav
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            aria-label="Lesson navigation"
          >
            {prev ? (
              <Link
                to={`/topics/${prev.slug}`}
                className="group p-4 rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-all flex flex-col gap-1"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-fg-subtle)]">
                  <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
                  Previous Lesson
                </span>
                <span className="text-sm font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors">
                  {formatTitle(prev.title)}
                </span>
                <span className="text-xs text-[var(--color-fg-muted)]">
                  {getModuleLabel(prev.module)}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                to={`/topics/${next.slug}`}
                className="group p-4 rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-all flex flex-col items-end text-right gap-1"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-fg-subtle)]">
                  Next Lesson
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
                <span className="text-sm font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors">
                  {formatTitle(next.title)}
                </span>
                <span className="text-xs text-[var(--color-fg-muted)]">
                  {getModuleLabel(next.module)}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </article>

        {/* Right Table of Contents */}
        {!focusMode && (
          <TableOfContents
            headings={headings}
            activeId={activeHeading}
            onScrollToTop={scrollToTop}
            readingProgress={readingProgress}
          />
        )}
      </div>

      {/* Floating Back to Top */}
      <button
        type="button"
        onClick={scrollToTop}
        className={`fixed bottom-20 lg:bottom-8 right-5 w-10 h-10 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] shadow-[var(--shadow-lg)] flex items-center justify-center transition-all duration-200 z-30 ${
          showBackToTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </>
  )
}

function TopicSkeleton() {
  return (
    <div className="max-w-[var(--content-width)] mx-auto px-4 sm:px-6 lg:px-10 py-10">
      <div className="animate-pulse space-y-5">
        <div className="h-4 bg-[var(--color-border)] rounded w-48" />
        <div className="h-9 bg-[var(--color-border)] rounded w-3/4" />
        <div className="h-px bg-[var(--color-border)] w-full my-6" />
        <div className="h-4 bg-[var(--color-border)] rounded w-full" />
        <div className="h-4 bg-[var(--color-border)] rounded w-5/6" />
        <div className="h-36 bg-[var(--color-border)] rounded-xl" />
        <div className="h-4 bg-[var(--color-border)] rounded w-full" />
        <div className="h-4 bg-[var(--color-border)] rounded w-2/3" />
      </div>
    </div>
  )
}
