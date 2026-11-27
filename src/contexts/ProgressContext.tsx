import { createContext, useContext, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
const Ctx = createContext<{ completed: Set<string>; mark: (s: string) => void; isDone: (s: string) => boolean }>({ completed: new Set(), mark: () => {}, isDone: () => false })
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(() => new Set(JSON.parse(localStorage.getItem('composehub:progress') || '[]')))
  const mark = useCallback((s: string) => setCompleted(prev => { const n = new Set(prev); n.has(s) ? n.delete(s) : n.add(s); localStorage.setItem('composehub:progress', JSON.stringify([...n])); return n }), [])
  const isDone = useCallback((s: string) => completed.has(s), [completed])
  return <Ctx.Provider value={{ completed, mark, isDone }}>{children}</Ctx.Provider>
}
export const useProgress = () => useContext(Ctx)
