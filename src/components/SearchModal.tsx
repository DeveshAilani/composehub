import { useEffect, useRef } from 'react'
import { Search, X, ArrowRight } from 'lucide-react'
import { SubjectIcon } from './SubjectIcon'
import type { Module } from '../utils/content'
import { formatTitle, getModuleLabel } from '../utils/content'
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
  const quickTopics = scopedQuickModules.slice(0, 4).flatMap((m) => m.topics.slice(0, 2))

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-slate-950/60 backdrop-blur-sm"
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
            placeholder="Search Kotlin, Compose & Coroutines lessons, internals, tags…"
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

        {/* Subject Scope Pills */}
        <div className="px-4 py-2 border-b border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
              subjectFilter === 'all'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
            }`}
          >
            All Subjects
          </button>
          {ACTIVE_SUBJECTS.map((subj) => (
            <button
              key={subj.slug}
              type="button"
              onClick={() => setSubjectFilter(subj.slug as ActiveSubjectSlug)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
                subjectFilter === subj.slug
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                  : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
              }`}
            >
              <SubjectIcon
                slug={subj.slug}
                size={12}
                variant={subjectFilter === subj.slug ? 'mono' : 'brand'}
              />
              <span>{subj.title}</span>
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[52vh] overflow-y-auto p-2">
          {query.trim() ? (
            results.length === 0 ? (
              <div className="py-10 px-4 text-center text-sm text-[var(--color-fg-muted)]">
                No lessons matched <span className="font-medium text-[var(--color-fg)]">"{query}"</span>
              </div>
            ) : (
              <ul role="listbox" className="space-y-1">
                {results.map((result, index) => {
                  const subjTitle = getSubjectBySlug(result.subject)?.shortTitle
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
                          <div className="text-sm font-medium truncate">
                            {formatTitle(result.title)}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[var(--color-fg-muted)] mt-0.5 truncate">
                            {subjTitle && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-[var(--color-bg-subtle)] text-[var(--color-fg)] border border-[var(--color-border)] text-[10px] font-semibold">
                                <SubjectIcon slug={result.subject} size={11} />
                                <span>{subjTitle}</span>
                              </span>
                            )}
                            <span>{getModuleLabel(result.module)}</span>
                            {result.tags.length > 0 && (
                              <span className="hidden sm:inline font-mono text-[11px] text-[var(--color-fg-subtle)] truncate">
                                · {result.tags.slice(0, 3).join(', ')}
                              </span>
                            )}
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
                Quick Jump
              </div>
              <ul className="space-y-1">
                {quickTopics.map((topic) => {
                  const subjTitle = getSubjectBySlug(topic.subject)?.shortTitle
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
                          })
                          onClose()
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)] transition-colors"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <SubjectIcon slug={topic.subject} size={14} />
                          <span className="text-sm font-medium truncate">{formatTitle(topic.title)}</span>
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-[var(--color-fg-subtle)] flex-shrink-0">
                          {subjTitle && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-[10px] font-semibold text-[var(--color-fg-muted)]">
                              <SubjectIcon slug={topic.subject} size={10} />
                              <span>{subjTitle}</span>
                            </span>
                          )}
                          <span className="hidden sm:inline">{getModuleLabel(topic.module)}</span>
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
