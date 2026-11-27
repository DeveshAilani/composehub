import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'

interface LayoutContextValue {
  sidebarOpen: boolean
  tocOpen: boolean
  searchOpen: boolean
  hasToc: boolean
  focusMode: boolean
  openSidebar: () => void
  closeSidebar: () => void
  toggleSidebar: () => void
  openToc: () => void
  closeToc: () => void
  toggleToc: () => void
  openSearch: () => void
  closeSearch: () => void
  setHasToc: (value: boolean) => void
  enterFocusMode: () => void
  exitFocusMode: () => void
  toggleFocusMode: () => void
}

const LayoutContext = createContext<LayoutContextValue | null>(null)

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [tocOpen, setTocOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [hasToc, setHasToc] = useState(false)
  const [focusMode, setFocusMode] = useState(false)

  const openSidebar = useCallback(() => {
    setTocOpen(false)
    setSidebarOpen(true)
  }, [])
  const closeSidebar = useCallback(() => setSidebarOpen(false), [])
  const toggleSidebar = useCallback(() => {
    setTocOpen(false)
    setSidebarOpen((p) => !p)
  }, [])

  const openToc = useCallback(() => {
    setSidebarOpen(false)
    setTocOpen(true)
  }, [])
  const closeToc = useCallback(() => setTocOpen(false), [])
  const toggleToc = useCallback(() => {
    setSidebarOpen(false)
    setTocOpen((p) => !p)
  }, [])

  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  const enterFocusMode = useCallback(() => {
    setSidebarOpen(false)
    setTocOpen(false)
    setFocusMode(true)
  }, [])
  const exitFocusMode = useCallback(() => setFocusMode(false), [])
  const toggleFocusMode = useCallback(() => {
    setSidebarOpen(false)
    setTocOpen(false)
    setFocusMode((p) => !p)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false)
      if (window.innerWidth >= 1280) setTocOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((p) => !p)
      } else if (e.key === 'Escape' && focusMode && !searchOpen) {
        setFocusMode(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [focusMode, searchOpen])

  useEffect(() => {
    document.body.style.overflow = sidebarOpen || tocOpen || searchOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [sidebarOpen, tocOpen, searchOpen])

  return (
    <LayoutContext.Provider
      value={{
        sidebarOpen,
        tocOpen,
        searchOpen,
        hasToc,
        focusMode,
        openSidebar,
        closeSidebar,
        toggleSidebar,
        openToc,
        closeToc,
        toggleToc,
        openSearch,
        closeSearch,
        setHasToc,
        enterFocusMode,
        exitFocusMode,
        toggleFocusMode,
      }}
    >
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const ctx = useContext(LayoutContext)
  if (!ctx) throw new Error('useLayout must be used within LayoutProvider')
  return ctx
}
