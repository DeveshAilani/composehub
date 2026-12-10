import { useState, useMemo, useEffect } from 'react'
import { Link, useLocation, NavLink, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  Search,
  CheckCircle2,
  Clock,
  X,
  PlayCircle,
  BookOpen,
  ArrowLeft,
  Star,
} from 'lucide-react'
import { SubjectIcon } from './SubjectIcon'
import type { Module, TopicMeta } from '../utils/content'
import { formatDurationHHMM, formatTitle, getModuleLabel, isTopicImportant } from '../utils/content'
import { ACTIVE_SUBJECTS, type ActiveSubjectSlug } from '../utils/subjects'
import { useProgress } from '../contexts/ProgressContext'
import { useLayout } from '../contexts/LayoutContext'
import { DrawerOverlay } from './DrawerOverlay'
import { AuthorLink } from './AuthorLink'

interface SidebarProps {
  modules: Module[]
  activeSubject: ActiveSubjectSlug
  hideOnDesktop?: boolean
}

function getSidebarStorageKey(subject: ActiveSubjectSlug): string {
  return `droidhub:sidebar-expanded:v2:${subject}`
}

function readSidebarExpanded(subject: ActiveSubjectSlug, modules: Module[]): string[] {
  const fallback = modules.slice(0, 3).map((m) => m.slug)
  const available = new Set(modules.map((m) => m.slug))
  try {
    const saved = localStorage.getItem(getSidebarStorageKey(subject))
    if (saved) {
      const parsed = JSON.parse(saved) as string[]
      const valid = parsed.filter((slug) => available.has(slug))
      if (valid.length > 0 || parsed.length === 0) return valid
    }
  } catch {}
  return fallback
}

export function Sidebar({ modules, activeSubject, hideOnDesktop = false }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const currentSlug = location.pathname.startsWith('/topics/')
    ? location.pathname.replace('/topics/', '').replace(/\/$/, '')
    : ''

  const { sidebarOpen, closeSidebar } = useLayout()
  const { completed } = useProgress()
  const [filterText, setFilterText] = useState('')
  const [importantOnly, setImportantOnly] = useState(false)

  const [expandedModules, setExpandedModules] = useState<string[]>(() =>
    readSidebarExpanded(activeSubject, modules)
  )

  useEffect(() => {
    if (!currentSlug) return
    const activeModule = modules.find((m) => m.topics.some((t) => t.slug === currentSlug))
    if (activeModule) {
      setExpandedModules((prev) =>
        prev.includes(activeModule.slug) ? prev : [...prev, activeModule.slug]
      )
    }
  }, [currentSlug, modules])

  useEffect(() => {
    localStorage.setItem(getSidebarStorageKey(activeSubject), JSON.stringify(expandedModules))
  }, [activeSubject, expandedModules])

  const toggleModule = (slug: string) => {
    setExpandedModules((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    )
  }

  const totalTopics = useMemo(
    () => modules.reduce((sum, m) => sum + m.topics.length, 0),
    [modules]
  )
  const completedCount = useMemo(
    () => modules.reduce((sum, m) => sum + m.topics.filter((t) => completed.has(t.slug)).length, 0),
    [modules, completed]
  )
  const overallPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0

  const nextUpTopic = useMemo<TopicMeta | null>(() => {
    for (const mod of modules) {
      const incomplete = mod.topics.find((t) => !completed.has(t.slug))
      if (incomplete) return incomplete
    }
    return null
  }, [modules, completed])

  const normalizedFilter = filterText.trim().toLowerCase()
  const filteredModules = useMemo(() => {
    if (!normalizedFilter && !importantOnly) return modules
    return modules
      .map((m) => {
        const modMatches =
          normalizedFilter.length > 0 &&
          getModuleLabel(m.slug).toLowerCase().includes(normalizedFilter)
        const matchingTopics = m.topics.filter((t) => {
          if (importantOnly && !isTopicImportant(t)) return false
          if (!normalizedFilter || modMatches) return true
          return (
            formatTitle(t.title).toLowerCase().includes(normalizedFilter) ||
            t.slug.toLowerCase().includes(normalizedFilter) ||
            t.tags.some((tag) => tag.toLowerCase().includes(normalizedFilter)) ||
            (t.interviewQuestions || []).some((q) => q.toLowerCase().includes(normalizedFilter))
          )
        })
        if (matchingTopics.length > 0) return { ...m, topics: matchingTopics }
        return null
      })
      .filter((m): m is Module => m !== null)
  }, [modules, normalizedFilter, importantOnly])

  const totalMinutes = useMemo(
    () => modules.reduce((sum, m) => sum + m.topics.reduce((s, t) => s + t.estimatedMinutes, 0), 0),
    [modules]
  )

  return (
    <>
      <DrawerOverlay open={sidebarOpen} onClose={closeSidebar} />

      <aside
        className={`fixed top-0 lg:top-[var(--header-height)] bottom-0 left-0 z-50 lg:z-30 w-[var(--sidebar-width)] bg-[var(--color-sidebar-bg)] border-r border-[var(--color-border)] flex flex-col transition-transform duration-200 ease-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${hideOnDesktop ? 'lg:hidden' : ''}`}
        role="navigation"
        aria-label="Tutorial curriculum"
      >
        {/* Mobile Drawer Header */}
        <div className="lg:hidden flex items-center justify-between h-[var(--header-height)] px-4 border-b border-[var(--color-border)]">
          <Link
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-2 font-bold text-base text-[var(--color-fg)]"
          >
            <BookOpen size={18} className="text-[var(--color-accent)]" />
            <span>DroidHub</span>
          </Link>
          <button
            onClick={closeSidebar}
            className="p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)]"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* 19-Group Switcher */}
        <div className="p-3 border-b border-[var(--color-border)] space-y-2 bg-[var(--color-bg-subtle)]/35">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={closeSidebar}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-fg-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              <ArrowLeft size={12} />
              <span>All 19 Groups</span>
            </Link>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-fg-subtle)]">
              Topic Group
            </span>
          </div>

          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
            <SubjectIcon slug={activeSubject} size={15} />
            <select
              value={activeSubject}
              onChange={(e) => {
                const next = e.target.value as ActiveSubjectSlug
                closeSidebar()
                navigate(`/subjects/${next}`)
              }}
              aria-label="Switch topic group"
              className="w-full bg-transparent text-xs font-semibold text-[var(--color-fg)] focus:outline-none cursor-pointer truncate"
            >
              {ACTIVE_SUBJECTS.map((subj) => (
                <option key={subj.slug} value={subj.slug}>
                  {String(subj.groupNumber).padStart(2, '0')} · {subj.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Progress Summary + Resume */}
        <div className="p-3.5 border-b border-[var(--color-border)] space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-[var(--color-fg)]">Group Progress</span>
              <span className="font-mono text-[var(--color-accent)] font-medium">
                {completedCount}/{totalTopics} ({overallPercent}%)
              </span>
            </div>
            <div className="h-1.5 bg-[var(--color-bg-subtle)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>

          {nextUpTopic && (
            <Link
              to={`/topics/${nextUpTopic.slug}`}
              onClick={closeSidebar}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[var(--color-accent-light)] border border-[var(--color-accent-ring)] text-xs font-medium text-[var(--color-accent)] hover:brightness-105 transition-all"
            >
              <PlayCircle size={15} className="flex-shrink-0" />
              <span className="truncate">Next: {formatTitle(nextUpTopic.title)}</span>
            </Link>
          )}

          {/* Filter curriculum + Star Toggle */}
          <div className="flex items-center gap-1.5">
            <div className="relative flex-1 min-w-0">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-fg-subtle)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter or Q#…"
                className="w-full pl-8 pr-2.5 py-1.5 bg-[var(--color-bg-subtle)] border border-[var(--color-border)] rounded-lg text-xs text-[var(--color-fg)] placeholder-[var(--color-fg-subtle)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                aria-label="Filter curriculum lessons"
              />
            </div>
            <button
              type="button"
              onClick={() => setImportantOnly((v) => !v)}
              title="Show only ★ Most-Asked interview topics"
              aria-label="Filter most-asked starred topics"
              aria-pressed={importantOnly}
              className={`px-2 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 flex-shrink-0 transition-colors ${
                importantOnly
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/40'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:text-[var(--color-fg)]'
              }`}
            >
              <Star size={12} fill={importantOnly ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Module & Topic Tree */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5" aria-label="Modules">
          {filteredModules.map((module) => {
            const moduleIndex = modules.findIndex((m) => m.slug === module.slug) + 1
            const isExpanded =
              normalizedFilter.length > 0 || importantOnly || expandedModules.includes(module.slug)
            const hasActiveTopic = module.topics.some((t) => t.slug === currentSlug)
            const moduleCompleted = module.topics.filter((t) => completed.has(t.slug)).length

            return (
              <div key={module.slug}>
                <button
                  onClick={() => toggleModule(module.slug)}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors ${
                    hasActiveTopic
                      ? 'bg-[var(--color-bg-hover)] text-[var(--color-fg)]'
                      : 'text-[var(--color-fg-muted)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)]'
                  }`}
                  aria-expanded={isExpanded}
                  aria-controls={`sidebar-module-${module.slug}`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-5 h-5 rounded text-[11px] font-mono font-semibold flex items-center justify-center flex-shrink-0 ${
                        hasActiveTopic ||
                        (moduleCompleted === module.topics.length && module.topics.length > 0)
                          ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                          : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-subtle)]'
                      }`}
                    >
                      {String(moduleIndex).padStart(2, '0')}
                    </span>
                    <span className="text-[13px] font-semibold truncate">
                      {getModuleLabel(module.slug)}
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="text-[11px] font-mono text-[var(--color-fg-subtle)]">
                      {moduleCompleted}/{module.topics.length}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`text-[var(--color-fg-subtle)] transition-transform duration-150 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`sidebar-module-${module.slug}`}
                    className="mt-1 ml-3 pl-3 border-l border-[var(--color-border)] space-y-0.5"
                  >
                    {module.topics.map((topic) => {
                      const active = topic.slug === currentSlug
                      const done = completed.has(topic.slug)
                      const important = isTopicImportant(topic)

                      return (
                        <NavLink
                          key={topic.slug}
                          to={`/topics/${topic.slug}`}
                          onClick={closeSidebar}
                          className={`group flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
                            active
                              ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)] font-medium'
                              : 'text-[var(--color-fg-muted)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)]'
                          }`}
                          aria-current={active ? 'page' : undefined}
                        >
                          {done ? (
                            <CheckCircle2
                              size={14}
                              className="flex-shrink-0 text-[var(--color-accent)]"
                            />
                          ) : (
                            <span
                              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mx-[3px] ${
                                active
                                  ? 'bg-[var(--color-accent)]'
                                  : 'bg-[var(--color-border-strong)] group-hover:bg-[var(--color-fg-subtle)]'
                              }`}
                            />
                          )}
                          <span className="flex-1 truncate">{formatTitle(topic.title)}</span>
                          {important && (
                            <Star
                              size={11}
                              fill="currentColor"
                              className="text-amber-500 flex-shrink-0"
                              aria-label="Most Asked Interview Topic"
                            />
                          )}
                        </NavLink>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}

          {filteredModules.length === 0 && (
            <div className="px-3 py-6 text-center text-xs text-[var(--color-fg-subtle)]">
              No matching lessons
            </div>
          )}
        </nav>

        {/* Footer stats & author */}
        <div className="px-3.5 py-3 border-t border-[var(--color-border)] space-y-2.5">
          <div className="px-0.5 flex items-center justify-between text-xs text-[var(--color-fg-subtle)]">
            <span className="flex items-center gap-1.5">
              <BookOpen size={13} />
              {totalTopics} lessons
            </span>
            <span className="flex items-center gap-1.5 tabular-nums">
              <Clock size={13} />
              {formatDurationHHMM(totalMinutes)} hrs
            </span>
          </div>
          <AuthorLink variant="compact" />
        </div>
      </aside>
    </>
  )
}
