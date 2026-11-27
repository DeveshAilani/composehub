import { Link, useLocation } from 'react-router-dom'
import { Home, Bookmark, BarChart3 } from 'lucide-react'

interface BottomTabBarProps {
  activeTab?: 'home' | 'bookmarks' | 'progress'
}

export function BottomTabBar({ activeTab }: BottomTabBarProps) {
  const location = useLocation()
  const resolvedTab =
    activeTab ??
    (location.pathname.startsWith('/bookmarks')
      ? 'bookmarks'
      : location.pathname.startsWith('/progress')
        ? 'progress'
        : 'home')

  const tabs = [
    { to: '/', label: 'Curriculum', icon: <Home size={19} />, key: 'home' as const },
    { to: '/bookmarks', label: 'Bookmarks', icon: <Bookmark size={19} />, key: 'bookmarks' as const },
    { to: '/progress', label: 'Progress', icon: <BarChart3 size={19} />, key: 'progress' as const },
  ]

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-[var(--color-border)] bg-[var(--color-header-bg)] backdrop-blur-md flex items-center justify-around px-4 z-40"
      aria-label="Mobile navigation"
    >
      {tabs.map((tab) => {
        const isActive = resolvedTab === tab.key
        return (
          <Link
            key={tab.key}
            to={tab.to}
            className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-colors ${
              isActive
                ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)] font-semibold'
                : 'text-[var(--color-fg-muted)] hover:bg-[var(--color-bg-hover)]'
            }`}
            aria-label={tab.label}
            aria-current={isActive ? 'page' : undefined}
          >
            {tab.icon}
            <span className="text-[11px]">{tab.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
