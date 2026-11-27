import { createContext, useContext, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
const Ctx = createContext<{ bookmarks: Set<string>; toggle: (s: string) => void; isBookmarked: (s: string) => boolean }>({ bookmarks: new Set(), toggle: () => {}, isBookmarked: () => false })
export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => new Set(JSON.parse(localStorage.getItem('composehub:bookmarks') || '[]')))
  const toggle = useCallback((s: string) => setBookmarks(prev => { const n = new Set(prev); n.has(s) ? n.delete(s) : n.add(s); localStorage.setItem('composehub:bookmarks', JSON.stringify([...n])); return n }), [])
  const isBookmarked = useCallback((s: string) => bookmarks.has(s), [bookmarks])
  return <Ctx.Provider value={{ bookmarks, toggle, isBookmarked }}>{children}</Ctx.Provider>
}
export const useBookmarks = () => useContext(Ctx)
