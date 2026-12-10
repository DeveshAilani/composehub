import { useMemo, useState } from 'react'
import { useBookmarks } from '../contexts/BookmarkContext'
import { Link } from 'react-router-dom'
import { Bookmark, X, Clock, ChevronRight, ArrowRight, Star } from 'lucide-react'
import { SubjectIcon } from '../components/SubjectIcon'
import { ImportantBadge } from '../components/ImportantBadge'
import {
  formatTitle,
  getModuleLabel,
  getAllModuleOrder,
  getDifficultyBg,
  getDifficultyColor,
  getDifficultyLabel,
  isTopicImportant,
} from '../utils/content'
import { getTopicMetaMap } from '../utils/modules'
import { ACTIVE_SUBJECTS, getSubjectBySlug, type ActiveSubjectSlug } from '../utils/subjects'

export default function BookmarksPage() {
  const { bookmarks, toggle } = useBookmarks()
  const [subjectFilter, setSubjectFilter] = useState<'all' | ActiveSubjectSlug>('all')
  const [importantOnly, setImportantOnly] = useState(false)
  const bookmarkArray = Array.from(bookmarks)
  const topicMeta = useMemo(() => getTopicMetaMap(), [])

  const sortedBookmarks = useMemo(() => {
    const order = getAllModuleOrder()
    return bookmarkArray
      .map((slug) => topicMeta[slug])
      .filter(Boolean)
      .sort((a, b) => order.indexOf(a.module) - order.indexOf(b.module))
  }, [bookmarkArray, topicMeta])

  const filteredBookmarks = useMemo(() => {
    return sortedBookmarks.filter((t) => {
      if (subjectFilter !== 'all' && t.subject !== subjectFilter) return false
      if (importantOnly && !isTopicImportant(t)) return false
      return true
    })
  }, [sortedBookmarks, subjectFilter, importantOnly])

  if (sortedBookmarks.length === 0) {
    return (
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-10 text-center shadow-[var(--shadow-sm)]">
          <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center">
            <Bookmark size={26} />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-fg)] mb-2">No bookmarks yet</h1>
          <p className="text-sm text-[var(--color-fg-muted)] mb-7 max-w-md mx-auto">
            Bookmark topics you want to revisit across all 19 Android &amp; Kotlin Groups. Click Save
            on any topic page.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-sm font-semibold rounded-xl hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Explore Topic Groups
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
      <header className="mb-8 pb-6 border-b border-[var(--color-border)] flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-fg)] tracking-tight">
            Bookmarks
          </h1>
          <p className="text-sm text-[var(--color-fg-muted)] mt-1">
            {sortedBookmarks.length} topic{sortedBookmarks.length !== 1 ? 's' : ''} saved for quick
            review
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as 'all' | ActiveSubjectSlug)}
            aria-label="Filter bookmarks by topic group"
            className="px-3 py-1.5 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-fg)] focus:outline-none focus:border-[var(--color-accent)]"
          >
            <option value="all">All Groups ({sortedBookmarks.length})</option>
            {ACTIVE_SUBJECTS.map((subj) => {
              const count = sortedBookmarks.filter((t) => t.subject === subj.slug).length
              return (
                <option key={subj.slug} value={subj.slug}>
                  {String(subj.groupNumber).padStart(2, '0')} · {subj.shortTitle} ({count})
                </option>
              )
            })}
          </select>

          <button
            type="button"
            onClick={() => setImportantOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
              importantOnly
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/40'
                : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:text-[var(--color-fg)]'
            }`}
            aria-pressed={importantOnly}
          >
            <Star size={12} fill={importantOnly ? 'currentColor' : 'none'} />
            <span>★ Most Asked</span>
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent)] hover:underline ml-1"
          >
            Browse groups
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      <div className="space-y-3">
        {filteredBookmarks.map((topic) => {
          const subjectLabel = getSubjectBySlug(topic.subject)?.shortTitle || 'Topic'
          const important = isTopicImportant(topic)

          return (
            <div
              key={topic.slug}
              className="group flex items-center gap-3 px-5 py-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] transition-all shadow-[var(--shadow-sm)]"
            >
              <Link
                to={`/topics/${topic.slug}`}
                className="flex-1 min-w-0 flex items-center gap-4"
              >
                <span className="w-9 h-9 rounded-xl bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                  <Bookmark size={16} fill="currentColor" />
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h2 className="text-sm sm:text-base font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors truncate">
                      {formatTitle(topic.title)}
                    </h2>
                    {important && (
                      <ImportantBadge interviewQuestions={topic.interviewQuestions} compact />
                    )}
                    <span
                      className="flex-shrink-0 px-2 py-0.5 text-[11px] font-medium rounded-full"
                      style={{
                        backgroundColor: getDifficultyBg(topic.difficulty),
                        color: getDifficultyColor(topic.difficulty),
                      }}
                    >
                      {getDifficultyLabel(topic.difficulty)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-[var(--color-fg-muted)] flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-semibold bg-[var(--color-bg-subtle)] text-[var(--color-fg)] border border-[var(--color-border)]">
                      <SubjectIcon slug={topic.subject} size={12} />
                      <span>{subjectLabel}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[var(--color-accent)] bg-[var(--color-accent-light)] font-medium">
                      {getModuleLabel(topic.module)}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Clock size={12} />
                      {topic.estimatedMinutes} min
                    </span>
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => toggle(topic.slug)}
                className="flex-shrink-0 p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-subtle)] hover:text-[var(--color-fg)] transition-colors"
                aria-label={`Remove ${formatTitle(topic.title)} bookmark`}
                title="Remove bookmark"
              >
                <X size={16} />
              </button>
            </div>
          )
        })}

        {filteredBookmarks.length === 0 && (
          <div className="p-8 text-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-sm text-[var(--color-fg-muted)]">
            No bookmarks match the selected filter.
          </div>
        )}
      </div>
    </div>
  )
}
