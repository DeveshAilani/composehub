import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type Theme = 'dark' | 'light' | 'warm' | 'syntax'

const THEME_ORDER: Theme[] = ['dark', 'light', 'warm', 'syntax']

const Ctx = createContext<{
  theme: Theme
  toggle: () => void
  setTheme: (theme: Theme) => void
}>({
  theme: 'dark',
  toggle: () => {},
  setTheme: () => {},
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('composehub:theme')
    return saved === 'light' || saved === 'dark' || saved === 'warm' || saved === 'syntax'
      ? saved
      : 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark', 'warm', 'syntax')
    root.classList.add(theme)
    root.style.colorScheme = theme === 'light' || theme === 'warm' ? 'light' : 'dark'
    localStorage.setItem('composehub:theme', theme)
  }, [theme])

  return (
    <Ctx.Provider
      value={{
        theme,
        setTheme,
        toggle: () =>
          setTheme((t) => THEME_ORDER[(THEME_ORDER.indexOf(t) + 1) % THEME_ORDER.length]),
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export const useTheme = () => useContext(Ctx)
