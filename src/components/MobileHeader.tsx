import { Menu, Search, Sun, Moon, Sparkles, Eye, ListTree, Cpu } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import { useBookmarks } from '../contexts/BookmarkContext'
import { useProgress } from '../contexts/ProgressContext'
import { getAllSubjectModules } from '../utils/modules'

interface TopHeaderProps {
  onOpenMenu: () => void
  onOpenSearch: () => void
  onOpenToc?: () => void
  showTocButton?: boolean
}

export function MobileHeader({
  onOpenMenu,
  onOpenSearch,
  onOpenToc,
  showTocButton = false,
}: TopHeaderProps) {
  const { theme, setTheme } = useTheme()
  const { bookmarks } = useBookmarks()
  const { completed } = useProgress()

  const totalTopics = getAllSubjectModules().reduce((sum, m) => sum + m.topics.length, 0)
  const pct = totalTopics > 0 ? Math.round((completed.size / totalTopics) * 100) : 0

  return (
    <header className="fixed top-0 left-0 right-0 h-[var(--header-height)] bg-[var(--color-header-bg)] backdrop-blur-md border-b border-[var(--color-border)] z-40">
      <div className="h-full px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Drawer Toggle + Brand */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={onOpenMenu}
            className="lg:hidden p-2 -ml-1 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)] transition-colors flex-shrink-0"
            aria-label="Open curriculum navigation"
          >
            <Menu size={20} />
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 text-[var(--color-fg)] hover:opacity-90 transition-opacity min-w-0"
            aria-label="DroidHub Home"
          >
            <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-fg)] flex items-center justify-center shadow-sm flex-shrink-0">
              <Cpu size={17} strokeWidth={2.3} />
            </span>
            <span className="flex items-center gap-2 min-w-0">
              <span className="font-bold text-base tracking-tight truncate">DroidHub</span>
              <span className="hidden xl:inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent)] border border-[var(--color-accent-ring)] flex-shrink-0">
                Android Hub
              </span>
            </span>
          </Link>
        </div>

        {/* Center: Search Trigger */}
        <button
          onClick={onOpenSearch}
          className="hidden sm:flex items-center justify-between gap-3 flex-1 max-w-[260px] md:max-w-xs lg:max-w-sm px-3 py-1.5 rounded-lg bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-sm text-[var(--color-fg-muted)] transition-colors min-w-0"
          aria-label="Search tutorial topics"
        >
          <span className="flex items-center gap-2 truncate">
            <Search size={14} className="text-[var(--color-fg-subtle)] flex-shrink-0" />
            <span className="truncate">Search lessons &amp; tags…</span>
          </span>
          <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[11px] font-mono rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-fg-subtle)] flex-shrink-0">
            ⌘K
          </kbd>
        </button>

        {/* Right: Quick Links + Theme + Mobile Search/ToC */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <nav className="hidden lg:flex items-center gap-1 mr-1" aria-label="Primary sections">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                    : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-[var(--color-bg-hover)]'
                }`
              }
            >
              Subjects
            </NavLink>
            <NavLink
              to="/bookmarks"
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                    : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-[var(--color-bg-hover)]'
                }`
              }
            >
              <span>Bookmarks</span>
              {bookmarks.size > 0 && (
                <span className="px-1.5 py-0.2 text-[11px] font-mono rounded-full bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border border-[var(--color-border)]">
                  {bookmarks.size}
                </span>
              )}
            </NavLink>
            <NavLink
              to="/progress"
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]'
                    : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-[var(--color-bg-hover)]'
                }`
              }
            >
              <span>Progress</span>
              <span className="px-1.5 py-0.2 text-[11px] font-mono rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent)]">
                {pct}%
              </span>
            </NavLink>
          </nav>

          <button
            onClick={onOpenSearch}
            className="sm:hidden p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)] transition-colors"
            aria-label="Search topics"
          >
            <Search size={18} />
          </button>

          {showTocButton && onOpenToc && (
            <button
              onClick={onOpenToc}
              className="xl:hidden p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)] transition-colors"
              aria-label="Open table of contents"
              title="On this page"
            >
              <ListTree size={18} />
            </button>
          )}

          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border)]"
            role="group"
            aria-label="Theme selector"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                theme === 'light'
                  ? 'bg-[var(--color-bg-elevated)] text-[var(--color-accent)] shadow-sm'
                  : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
              }`}
              aria-pressed={theme === 'light'}
              aria-label="Light theme"
              title="Light theme"
            >
              <Sun size={14} />
              <span className="hidden md:inline">Light</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('warm')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                theme === 'warm'
                  ? 'bg-[var(--color-bg-elevated)] text-[var(--color-accent)] shadow-sm'
                  : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
              }`}
              aria-pressed={theme === 'warm'}
              aria-label="Warm eye-care light theme"
              title="Warm (Eye-friendly light) theme"
            >
              <Eye size={14} />
              <span className="hidden md:inline">Warm</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                theme === 'dark'
                  ? 'bg-[var(--color-bg-elevated)] text-[var(--color-accent)] shadow-sm'
                  : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
              }`}
              aria-pressed={theme === 'dark'}
              aria-label="Dark theme"
              title="Dark theme"
            >
              <Moon size={14} />
              <span className="hidden md:inline">Dark</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('syntax')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                theme === 'syntax'
                  ? 'bg-[var(--color-bg-elevated)] text-[var(--color-accent)] shadow-sm'
                  : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
              }`}
              aria-pressed={theme === 'syntax'}
              aria-label="Syntax theme"
              title="Syntax (Tailwind UI) theme"
            >
              <Sparkles size={14} />
              <span className="hidden md:inline">Syntax</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
