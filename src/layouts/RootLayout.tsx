import { useEffect, useMemo, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useLayout } from '../contexts/LayoutContext'
import { getOrderedModules } from '../utils/modules'
import { MobileHeader } from '../components/MobileHeader'
import { Sidebar } from '../components/Sidebar'
import { SearchModal } from '../components/SearchModal'
import { BottomTabBar } from '../components/BottomTabBar'
import { AuthorLink } from '../components/AuthorLink'
import { ttsService } from '../services/ttsService'

export default function RootLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const {
    toggleSidebar,
    openSearch,
    closeSearch,
    searchOpen,
    toggleToc,
    hasToc,
    focusMode,
    exitFocusMode,
  } = useLayout()
  const modules = useMemo(() => getOrderedModules(), [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!pathname.startsWith('/topics/')) {
      exitFocusMode()
    }
  }, [pathname, exitFocusMode])

  // Pre-warm neural TTS model in the background shortly after app mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ttsService.warmUp()
    }, 800)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-fg)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {!focusMode && (
        <MobileHeader
          onOpenMenu={toggleSidebar}
          onOpenSearch={openSearch}
          onOpenToc={toggleToc}
          showTocButton={hasToc}
        />
      )}

      {!focusMode && <Sidebar modules={modules} />}

      <SearchModal open={searchOpen} onClose={closeSearch} modules={modules} />

      <main
        id="main-content"
        className={`flex-1 pb-10 lg:pb-12 ${
          focusMode
            ? 'pt-6'
            : 'pt-[var(--header-height)] lg:pl-[var(--sidebar-width)]'
        }`}
        role="main"
      >
        {children}
      </main>

      <footer className={`${focusMode ? '' : 'lg:pl-[var(--sidebar-width)]'} pb-20 lg:pb-6`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[var(--color-fg-muted)]">
          <span>ComposeHub — Android Jetpack Compose Knowledge Base</span>
          <div className="flex items-center gap-2">
            <span className="text-[var(--color-fg-subtle)]">Created by</span>
            <AuthorLink variant="footer" />
          </div>
        </div>
      </footer>

      {!focusMode && <BottomTabBar />}
    </div>
  )
}
