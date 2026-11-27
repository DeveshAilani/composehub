import { useEffect, useMemo, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useLayout } from '../contexts/LayoutContext'
import { getOrderedModules } from '../utils/modules'
import { MobileHeader } from '../components/MobileHeader'
import { Sidebar } from '../components/Sidebar'
import { SearchModal } from '../components/SearchModal'
import { BottomTabBar } from '../components/BottomTabBar'

export default function RootLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const { toggleSidebar, openSearch, closeSearch, searchOpen, toggleToc, hasToc } = useLayout()
  const modules = useMemo(() => getOrderedModules(), [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <MobileHeader
        onOpenMenu={toggleSidebar}
        onOpenSearch={openSearch}
        onOpenToc={toggleToc}
        showTocButton={hasToc}
      />

      <Sidebar modules={modules} />

      <SearchModal open={searchOpen} onClose={closeSearch} modules={modules} />

      <main
        id="main-content"
        className="pt-[var(--header-height)] pb-20 lg:pb-12 lg:pl-[var(--sidebar-width)] min-h-screen"
        role="main"
      >
        {children}
      </main>

      <BottomTabBar />
    </div>
  )
}
