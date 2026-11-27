import { Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Bookmark,
  Layers,
  ChevronsUpDown,
} from 'lucide-react'
import {
  formatTitle,
  getModuleLabel,
  getModuleOrder,
  getDifficultyColor,
  getDifficultyLabel,
} from '../utils/content'
import { getOrderedModules } from '../utils/modules'
import { useProgress } from '../contexts/ProgressContext'
import { useBookmarks } from '../contexts/BookmarkContext'

export default function HomePage() {
  const modules = useMemo(() => getOrderedModules(), [])
  const { completed } = useProgress()
  const { isBookmarked } = useBookmarks()
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all')

  const [expandedModules, setExpandedModules] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('composehub:home-expanded')
      return saved ? JSON.parse(saved) : getModuleOrder().slice(0, 3)
    } catch {
      return getModuleOrder().slice(0, 3)
    }
  })

  useEffect(() => {
    localStorage.setItem('composehub:home-expanded', JSON.stringify(expandedModules))
  }, [expandedModules])

  const totalTopics = useMemo(
    () => modules.reduce((sum, m) => sum + m.topics.length, 0),
    [modules]
  )
  const totalMinutes = useMemo(
    () => modules.reduce((sum, m) => sum + m.topics.reduce((s, t) => s + t.estimatedMinutes, 0), 0),
    [modules]
  )
  const nextTopic = useMemo(() => {
    for (const mod of modules) {
      const pending = mod.topics.find((t) => !completed.has(t.slug))
      if (pending) return pending
    }
    return modules[0]?.topics[0] ?? null
  }, [modules, completed])

  const toggleModule = (slug: string) => {
    setExpandedModules((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    )
  }

  const allExpanded = expandedModules.length === modules.length
  const toggleAllModules = () => {
    setExpandedModules(allExpanded ? [] : modules.map((m) => m.slug))
  }

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
      {/* Tutorial Hero Card */}
      <header className="relative overflow-hidden rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-6 sm:p-8 lg:p-10 mb-10 shadow-[var(--shadow-sm)]">
        <div
          className="absolute inset-0 tutorial-grid-bg opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--color-accent)] opacity-[0.07] blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent-light)] border border-[var(--color-accent-ring)] text-[var(--color-accent)] text-xs font-semibold mb-5">
            <Layers size={13} />
            <span>Jetpack Compose Curriculum · Beginner to Senior</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[var(--color-fg)] tracking-tight leading-[1.15] mb-4">
            Android Jetpack Compose
          </h1>

          <p className="text-[var(--color-fg-muted)] text-base sm:text-[17px] leading-relaxed max-w-2xl mb-7">
            Learn Compose step-by-step—from core UI elements, layouts, and state hoisting to
            runtime internals, architecture, and Android interview prep with practical Lenskart app
            examples.
          </p>

          {/* Primary Action + Stats */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            {nextTopic && (
              <Link
                to={`/topics/${nextTopic.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-sm font-semibold rounded-xl hover:bg-[var(--color-accent-hover)] transition-colors shadow-sm"
              >
                <span>
                  {completed.size > 0
                    ? `Continue: ${formatTitle(nextTopic.title)}`
                    : 'Start with Compose Basics'}
                </span>
                <ArrowRight size={16} />
              </Link>
            )}
            <Link
              to="/progress"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-[var(--color-fg)] text-sm font-medium rounded-xl transition-colors"
            >
              <span>View Progress</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[var(--color-border)] text-sm">
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <BookOpen size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {totalTopics} topics across {modules.length} modules
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <Clock size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {totalMinutes} min total reading time
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                Track progress &amp; bookmark
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Curriculum Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-xl font-bold text-[var(--color-fg)] tracking-tight">
            Tutorial Curriculum
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-fg-muted)] mt-0.5">
            {modules.length} structured modules ordered from beginner fundamentals to senior architecture
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-xs">
            {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficultyFilter(level)}
                className={`px-2.5 py-1 rounded-lg font-medium capitalize transition-colors ${
                  difficultyFilter === level
                    ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                    : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleAllModules}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-bg-elevated)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors flex-shrink-0"
          >
            <ChevronsUpDown size={14} />
            <span>{allExpanded ? 'Collapse all' : 'Expand all'}</span>
          </button>
        </div>
      </div>

      {/* Modules */}
      <nav className="space-y-3.5" aria-label="Learning modules">
        {modules.map((module, index) => {
          const visibleTopics =
            difficultyFilter === 'all'
              ? module.topics
              : module.topics.filter((t) => t.difficulty === difficultyFilter)
          if (visibleTopics.length === 0) return null
          const isExpanded = difficultyFilter !== 'all' || expandedModules.includes(module.slug)
          const moduleMinutes = visibleTopics.reduce((s, t) => s + t.estimatedMinutes, 0)
          const moduleDone = visibleTopics.filter((t) => completed.has(t.slug)).length
          const modulePct =
            visibleTopics.length > 0 ? Math.round((moduleDone / visibleTopics.length) * 100) : 0

          return (
            <section
              key={module.slug}
              className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--color-border-strong)]"
            >
              <button
                type="button"
                onClick={() => toggleModule(module.slug)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 hover:bg-[var(--color-bg-hover)]/60 transition-colors text-left"
                aria-expanded={isExpanded}
                aria-controls={`home-module-${module.slug}`}
              >
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 ${
                      moduleDone === module.topics.length && module.topics.length > 0
                        ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                        : 'bg-[var(--color-accent-light)] text-[var(--color-accent)] border border-[var(--color-accent-ring)]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[15px] text-[var(--color-fg)] truncate">
                      {getModuleLabel(module.slug)}
                    </h3>
                    <p className="text-xs text-[var(--color-fg-muted)] mt-0.5 truncate">
                      {visibleTopics.length} {visibleTopics.length === 1 ? 'topic' : 'topics'} •{' '}
                      {moduleMinutes} min
                      {moduleDone > 0 && ` • ${moduleDone}/${visibleTopics.length} completed`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="hidden sm:flex items-center gap-2 w-24">
                    <div className="flex-1 h-1.5 bg-[var(--color-bg-subtle)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-300"
                        style={{ width: `${modulePct}%` }}
                      />
                    </div>
                  </div>
                  <ChevronDown
                    size={17}
                    className={`text-[var(--color-fg-subtle)] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {isExpanded && (
                <div
                  id={`home-module-${module.slug}`}
                  role="region"
                  aria-label={`${getModuleLabel(module.slug)} topics`}
                  className="border-t border-[var(--color-border)] bg-[var(--color-bg-subtle)]/35 p-2.5 sm:p-3 space-y-1"
                >
                  {visibleTopics.map((topic) => {
                    const done = completed.has(topic.slug)
                    const saved = isBookmarked(topic.slug)

                    return (
                      <Link
                        key={topic.slug}
                        to={`/topics/${topic.slug}`}
                        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group hover:bg-[var(--color-bg-elevated)] border border-transparent hover:border-[var(--color-border)]"
                      >
                        {done ? (
                          <CheckCircle2
                            size={17}
                            className="text-[var(--color-accent)] flex-shrink-0"
                          />
                        ) : (
                          <span className="w-[17px] h-[17px] rounded-full border-2 border-[var(--color-border-strong)] group-hover:border-[var(--color-accent)] transition-colors flex-shrink-0" />
                        )}

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-medium text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors truncate">
                              {formatTitle(topic.title)}
                            </span>
                            <span
                              className="flex-shrink-0 px-2 py-0.5 text-[11px] font-medium rounded-full"
                              style={{
                                backgroundColor: `${getDifficultyColor(topic.difficulty)}1f`,
                                color: getDifficultyColor(topic.difficulty),
                              }}
                            >
                              {getDifficultyLabel(topic.difficulty)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 text-xs text-[var(--color-fg-subtle)] flex-shrink-0">
                          {saved && (
                            <Bookmark
                              size={13}
                              className="text-[var(--color-accent)]"
                              fill="currentColor"
                            />
                          )}
                          <span className="font-mono">{topic.estimatedMinutes}m</span>
                          <ArrowRight
                            size={15}
                            className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[var(--color-accent)] transition-all"
                          />
                        </div>
                      </Link>
                    )
                  })}
                </div>
              )}
            </section>
          )
        })}
      </nav>

      {/* Footer CTA */}
      <div className="mt-10 p-7 sm:p-8 rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-center shadow-[var(--shadow-sm)]">
        <h3 className="text-lg sm:text-xl font-bold text-[var(--color-fg)] mb-2">
          Ready to start learning?
        </h3>
        <p className="text-sm text-[var(--color-fg-muted)] mb-6 max-w-xl mx-auto">
          Pick a module above or jump straight to a topic. Your progress and bookmarks are saved
          automatically.
        </p>
        <Link
          to="/topics/compose-basics"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-sm font-semibold rounded-xl hover:bg-[var(--color-accent-hover)] transition-colors"
        >
          Start with Compose Basics
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}
