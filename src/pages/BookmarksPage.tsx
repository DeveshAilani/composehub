import { useMemo, useState } from 'react'
import { useBookmarks } from '../contexts/BookmarkContext'
import { Link } from 'react-router-dom'
import { Bookmark, X, Clock, ChevronRight, ArrowRight } from 'lucide-react'
import { SubjectIcon } from '../components/SubjectIcon'
import {
  formatTitle,
  getModuleLabel,
  getAllModuleOrder,
  getDifficultyBg,
  getDifficultyColor,
  getDifficultyLabel,
} from '../utils/content'
import { getTopicMetaMap } from '../utils/modules'
import { ACTIVE_SUBJECTS, getSubjectBySlug, type ActiveSubjectSlug } from '../utils/subjects'

export default function BookmarksPage() {
  const { bookmarks, toggle } = useBookmarks()
  const [subjectFilter, setSubjectFilter] = useState<'all' | ActiveSubjectSlug>('all')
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
    if (subjectFilter === 'all') return sortedBookmarks
    return sortedBookmarks.filter((t) => t.subject === subjectFilter)
  }, [sortedBookmarks, subjectFilter])

  if (sortedBookmarks.length === 0) {
    return (
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-10 text-center shadow-[var(--shadow-sm)]">
          <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center">
            <Bookmark size={26} />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-fg)] mb-2">No bookmarks yet</h1>
          <p className="text-sm text-[var(--color-fg-muted)] mb-7 max-w-md mx-auto">
            Bookmark topics you want to revisit across Kotlin, Jetpack Compose, or Coroutines. Click Save on any
            topic page.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-sm font-semibold rounded-xl hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Explore Subjects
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

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-xs">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                subjectFilter === 'all'
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                  : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
              }`}
            >
              All ({sortedBookmarks.length})
            </button>
            {ACTIVE_SUBJECTS.map((subj) => {
              const count = sortedBookmarks.filter((t) => t.subject === subj.slug).length
              return (
                <button
                  key={subj.slug}
                  type="button"
                  onClick={() => setSubjectFilter(subj.slug as ActiveSubjectSlug)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-colors ${
                    subjectFilter === subj.slug
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                      : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
                  }`}
                >
                  <SubjectIcon
                    slug={subj.slug}
                    size={13}
                    variant={subjectFilter === subj.slug ? 'mono' : 'brand'}
                  />
                  <span>{subj.shortTitle} ({count})</span>
                </button>
              )
            })}
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent)] hover:underline"
          >
            Browse subjects
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      <div className="space-y-3">
        {filteredBookmarks.map((topic) => {
          const subjectLabel = getSubjectBySlug(topic.subject)?.shortTitle || 'Topic'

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
            No bookmarks saved in this subject yet.
          </div>
        )}
      </div>
    </div>
  )
}
