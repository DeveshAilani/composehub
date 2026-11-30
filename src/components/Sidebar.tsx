import { useState, useMemo, useEffect } from 'react'
import { Link, useLocation, NavLink } from 'react-router-dom'
import {
  ChevronDown,
  Search,
  CheckCircle2,
  Clock,
  X,
  PlayCircle,
  BookOpen,
  ArrowLeft,
  Code2,
  Layers,
  Workflow,
} from 'lucide-react'
import type { Module, TopicMeta } from '../utils/content'
import { formatTitle, getModuleLabel } from '../utils/content'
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
  return subject === 'jetpack-compose'
    ? 'composehub:sidebar-expanded'
    : `droidhub:sidebar-expanded:${subject}`
}

function readSidebarExpanded(subject: ActiveSubjectSlug, modules: Module[]): string[] {
  const fallback = modules.slice(0, 3).map((m) => m.slug)
  try {
    const saved = localStorage.getItem(getSidebarStorageKey(subject))
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export function Sidebar({ modules, activeSubject, hideOnDesktop = false }: SidebarProps) {
  const location = useLocation()
  const currentSlug = location.pathname.startsWith('/topics/')
    ? location.pathname.replace('/topics/', '').replace(/\/$/, '')
    : ''

  const { sidebarOpen, closeSidebar } = useLayout()
  const { completed } = useProgress()
  const [filterText, setFilterText] = useState('')

  const [expandedModules, setExpandedModules] = useState<string[]>(() =>
    readSidebarExpanded(activeSubject, modules)
  )

  // Auto-expand the module containing the active topic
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
    if (!normalizedFilter) return modules
    return modules
      .map((m) => {
        const modMatches = getModuleLabel(m.slug).toLowerCase().includes(normalizedFilter)
        const matchingTopics = m.topics.filter(
          (t) =>
            formatTitle(t.title).toLowerCase().includes(normalizedFilter) ||
            t.slug.toLowerCase().includes(normalizedFilter) ||
            t.tags.some((tag) => tag.toLowerCase().includes(normalizedFilter))
        )
        if (modMatches) return m
        if (matchingTopics.length > 0) return { ...m, topics: matchingTopics }
        return null
      })
      .filter((m): m is Module => m !== null)
  }, [modules, normalizedFilter])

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

        {/* Subject Switcher */}
        <div className="p-3 border-b border-[var(--color-border)] space-y-2 bg-[var(--color-bg-subtle)]/35">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={closeSidebar}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-fg-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              <ArrowLeft size={12} />
              <span>All Subjects</span>
            </Link>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-fg-subtle)]">
              Track
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[var(--color-bg-subtle)] border border-[var(--color-border)]">
            {ACTIVE_SUBJECTS.map((subj) => {
              const isSelected = subj.slug === activeSubject
              return (
                <Link
                  key={subj.slug}
                  to={subj.route || `/subjects/${subj.slug}`}
                  onClick={closeSidebar}
                  className={`flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[var(--color-bg-elevated)] text-[var(--color-accent)] shadow-sm border border-[var(--color-border)]'
                      : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-[var(--color-bg-hover)]/60'
                  }`}
                >
                  {subj.slug === 'kotlin' ? (
                    <Code2 size={13} className="flex-shrink-0" />
                  ) : subj.slug === 'coroutines-internals' ? (
                    <Workflow size={13} className="flex-shrink-0" />
                  ) : (
                    <Layers size={13} className="flex-shrink-0" />
                  )}
                  <span>{subj.shortTitle}</span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Progress Summary + Resume */}
        <div className="p-3.5 border-b border-[var(--color-border)] space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-[var(--color-fg)]">Track Progress</span>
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

          {/* Filter curriculum */}
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-fg-subtle)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter lessons…"
              className="w-full pl-8 pr-3 py-1.5 bg-[var(--color-bg-subtle)] border border-[var(--color-border)] rounded-lg text-xs text-[var(--color-fg)] placeholder-[var(--color-fg-subtle)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
              aria-label="Filter curriculum lessons"
            />
          </div>
        </div>

        {/* Module & Topic Tree */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5" aria-label="Modules">
          {filteredModules.map((module) => {
            const moduleIndex = modules.findIndex((m) => m.slug === module.slug) + 1
            const isExpanded = normalizedFilter.length > 0 || expandedModules.includes(module.slug)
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
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {totalMinutes} min
            </span>
          </div>
          <AuthorLink variant="compact" />
        </div>
      </aside>
    </>
  )
}
