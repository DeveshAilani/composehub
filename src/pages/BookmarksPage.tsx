import { useMemo } from 'react'
import { useBookmarks } from '../contexts/BookmarkContext'
import { Link } from 'react-router-dom'
import { Bookmark, X, Clock, ChevronRight, ArrowRight } from 'lucide-react'
import {
  formatTitle,
  getModuleLabel,
  getModuleOrder,
  getDifficultyColor,
  getDifficultyLabel,
} from '../utils/content'
import { getTopicMetaMap } from '../utils/modules'

export default function BookmarksPage() {
  const { bookmarks, toggle } = useBookmarks()
  const bookmarkArray = Array.from(bookmarks)
  const topicMeta = useMemo(() => getTopicMetaMap(), [])

  const sortedBookmarks = useMemo(() => {
    const order = getModuleOrder()
    return bookmarkArray
      .map((slug) => topicMeta[slug])
      .filter(Boolean)
      .sort((a, b) => order.indexOf(a.module) - order.indexOf(b.module))
  }, [bookmarkArray, topicMeta])

  if (sortedBookmarks.length === 0) {
    return (
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-10 text-center shadow-[var(--shadow-sm)]">
          <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center">
            <Bookmark size={26} />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-fg)] mb-2">No bookmarks yet</h1>
          <p className="text-sm text-[var(--color-fg-muted)] mb-7 max-w-md mx-auto">
            Bookmark topics you want to revisit. Click the bookmark icon on any topic page.
          </p>
          <Link
            to="/topics/compose-basics"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-sm font-semibold rounded-xl hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Start learning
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
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent)] hover:underline"
        >
          Browse curriculum
          <ArrowRight size={14} />
        </Link>
      </header>

      <div className="space-y-3">
        {sortedBookmarks.map((topic) => (
          <Link
            key={topic.slug}
            to={`/topics/${topic.slug}`}
            className="group flex items-center gap-4 px-5 py-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] transition-all shadow-[var(--shadow-sm)]"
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
                    backgroundColor: `${getDifficultyColor(topic.difficulty)}1f`,
                    color: getDifficultyColor(topic.difficulty),
                  }}
                >
                  {getDifficultyLabel(topic.difficulty)}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[var(--color-fg-muted)]">
                <span className="px-2 py-0.5 rounded-md text-[var(--color-accent)] bg-[var(--color-accent-light)] font-medium">
                  {getModuleLabel(topic.module)}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Clock size={12} />
                  {topic.estimatedMinutes} min
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                toggle(topic.slug)
              }}
              className="flex-shrink-0 p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-subtle)] hover:text-[var(--color-fg)] transition-colors"
              aria-label={`Remove ${formatTitle(topic.title)} bookmark`}
              title="Remove bookmark"
            >
              <X size={16} />
            </button>
          </Link>
        ))}
      </div>
    </div>
  )
}
