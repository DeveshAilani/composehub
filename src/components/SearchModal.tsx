import { useEffect, useRef } from 'react'
import { Search, X, ArrowRight, Star } from 'lucide-react'
import { SubjectIcon } from './SubjectIcon'
import { ImportantBadge } from './ImportantBadge'
import type { Module } from '../utils/content'
import { formatTitle, getModuleLabel, isTopicImportant } from '../utils/content'
import { ACTIVE_SUBJECTS, getSubjectBySlug, type ActiveSubjectSlug } from '../utils/subjects'
import { useSearch } from '../hooks/useSearch'

interface SearchModalProps {
  open: boolean
  onClose: () => void
  modules: Module[]
}

export function SearchModal({ open, onClose, modules }: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const {
    query,
    subjectFilter,
    setSubjectFilter,
    importantOnly,
    toggleImportantOnly,
    performSearch,
    results,
    selectedIndex,
    selectResult,
    handleKeyDown,
    setOpen,
  } = useSearch(modules, onClose)

  useEffect(() => {
    if (open) {
      setOpen(true)
      const timer = setTimeout(() => inputRef.current?.focus(), 20)
      return () => clearTimeout(timer)
    }
  }, [open, setOpen])

  if (!open) return null

  const scopedQuickModules =
    subjectFilter === 'all' ? modules : modules.filter((m) => m.subject === subjectFilter)
  const quickTopics = scopedQuickModules
    .flatMap((m) => m.topics)
    .filter((t) => isTopicImportant(t))
    .slice(0, 6)

  const fallbackQuick =
    quickTopics.length > 0
      ? quickTopics
      : scopedQuickModules.slice(0, 4).flatMap((m) => m.topics.slice(0, 2))

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search tutorial topics"
    >
      <div
        className="w-full max-w-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border-strong)] rounded-2xl shadow-[var(--shadow-lg)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--color-border)]">
          <Search size={18} className="text-[var(--color-accent)] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => performSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                onClose()
              } else {
                handleKeyDown(e)
              }
            }}
            placeholder="Search lessons, topics, tags, or question ID (e.g. Q15, Q109)…"
            className="flex-1 bg-transparent text-sm text-[var(--color-fg)] placeholder-[var(--color-fg-subtle)] focus:outline-none"
            autoComplete="off"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-subtle)]"
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </div>

        {/* Group Scope & Star Filter */}
        <div className="px-4 py-2 border-b border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <span className="text-[11px] font-semibold text-[var(--color-fg-muted)]">Group:</span>
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as 'all' | ActiveSubjectSlug)}
              aria-label="Filter search by topic group"
              className="flex-1 max-w-[260px] px-2.5 py-1 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-fg)] focus:outline-none focus:border-[var(--color-accent)]"
            >
              <option value="all">All 19 Topic Groups</option>
              {ACTIVE_SUBJECTS.map((subj) => (
                <option key={subj.slug} value={subj.slug}>
                  {String(subj.groupNumber).padStart(2, '0')} · {subj.title}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => toggleImportantOnly()}
            aria-pressed={importantOnly}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors ${
              importantOnly
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/40'
                : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:text-[var(--color-fg)]'
            }`}
          >
            <Star size={12} fill={importantOnly ? 'currentColor' : 'none'} />
            <span>★ Most Asked Only</span>
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[52vh] overflow-y-auto p-2">
          {query.trim() || importantOnly ? (
            results.length === 0 ? (
              <div className="py-10 px-4 text-center text-sm text-[var(--color-fg-muted)]">
                No lessons matched{' '}
                {query.trim() ? (
                  <span className="font-medium text-[var(--color-fg)]">"{query}"</span>
                ) : (
                  'current filters'
                )}
              </div>
            ) : (
              <ul role="listbox" className="space-y-1">
                {results.map((result, index) => {
                  const subjInfo = getSubjectBySlug(result.subject)
                  return (
                    <li key={result.slug}>
                      <button
                        onClick={() => {
                          selectResult(result)
                          onClose()
                        }}
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                          index === selectedIndex
                            ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                            : 'hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)]'
                        }`}
                        role="option"
                        aria-selected={index === selectedIndex}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium truncate">
                              {formatTitle(result.title)}
                            </span>
                            {result.isImportant && (
                              <ImportantBadge
                                interviewQuestions={result.interviewQuestions}
                                compact
                              />
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[var(--color-fg-muted)] mt-0.5 truncate">
                            {subjInfo && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-[var(--color-bg-subtle)] text-[var(--color-fg)] border border-[var(--color-border)] text-[10px] font-semibold">
                                <SubjectIcon slug={result.subject} size={11} />
                                <span>
                                  {String(subjInfo.groupNumber).padStart(2, '0')} · {subjInfo.shortTitle}
                                </span>
                              </span>
                            )}
                            <span>{getModuleLabel(result.module)}</span>
                          </div>
                        </div>
                        <ArrowRight size={15} className="flex-shrink-0 opacity-60" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            )
          ) : (
            <div className="p-2">
              <div className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-fg-subtle)]">
                Most-Asked Quick Jump
              </div>
              <ul className="space-y-1">
                {fallbackQuick.map((topic) => {
                  const subjInfo = getSubjectBySlug(topic.subject)
                  const imp = isTopicImportant(topic)
                  return (
                    <li key={topic.slug}>
                      <button
                        onClick={() => {
                          selectResult({
                            slug: topic.slug,
                            title: topic.title,
                            module: topic.module,
                            subject: topic.subject,
                            excerpt: '',
                            tags: topic.tags,
                            isImportant: imp,
                            interviewQuestions: topic.interviewQuestions,
                          })
                          onClose()
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)] transition-colors"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <SubjectIcon slug={topic.subject} size={14} />
                          <span className="text-sm font-medium truncate">
                            {formatTitle(topic.title)}
                          </span>
                          {imp && (
                            <ImportantBadge
                              interviewQuestions={topic.interviewQuestions}
                              compact
                            />
                          )}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-[var(--color-fg-subtle)] flex-shrink-0">
                          {subjInfo && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-[10px] font-semibold text-[var(--color-fg-muted)]">
                              <span>{subjInfo.groupCode}</span>
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Footer hints */}
        <div className="px-4 py-2.5 border-t border-[var(--color-border)] bg-[var(--color-bg-subtle)] flex items-center justify-between text-[11px] text-[var(--color-fg-subtle)]">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] font-mono">
                ↑↓
              </kbd>{' '}
              navigate
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] font-mono">
                ↵
              </kbd>{' '}
              open
            </span>
          </div>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] font-mono">
              esc
            </kbd>{' '}
            close
          </span>
        </div>
      </div>
    </div>
  )
}
