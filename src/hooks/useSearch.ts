import { useState, useCallback, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Module, SearchResult } from '../utils/content'
import { formatTitle, getModuleLabel } from '../utils/content'
import { getSearchIndex, searchIndex } from '../utils/search'

export function useSearch(modules: Module[], onNavigate?: () => void) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [open, setOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [indexReady, setIndexReady] = useState(false)

  const searchIndexData = useMemo(() => {
    return getSearchIndex(
      modules.map((m) => ({
        ...m,
        title: getModuleLabel(m.slug),
        topics: m.topics.map((t) => ({
          ...t,
          title: t.title === t.slug ? formatTitle(t.slug) : t.title,
        })),
      }))
    )
  }, [modules])

  useEffect(() => {
    setIndexReady(true)
  }, [])

  const performSearch = useCallback(
    (q: string) => {
      setQuery(q)
      if (!q.trim()) {
        setResults([])
        setSelectedIndex(0)
        return
      }

      const searchResults = searchIndex(searchIndexData, q, 10)
      setResults(searchResults)
      setSelectedIndex(0)
      setOpen(true)
    },
    [searchIndexData]
  )

  const selectResult = useCallback(
    (result: SearchResult) => {
      navigate(`/topics/${result.slug}`)
      setOpen(false)
      setQuery('')
      setResults([])
      onNavigate?.()
    },
    [navigate, onNavigate]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!open || results.length === 0) {
        if (e.key === 'Escape') setOpen(false)
        return
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex((prev) => Math.max(prev - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          if (results[selectedIndex]) {
            selectResult(results[selectedIndex])
          }
          break
        case 'Escape':
          setOpen(false)
          break
      }
    },
    [open, results, selectedIndex, selectResult]
  )

  return {
    query,
    setQuery: performSearch,
    results,
    open,
    setOpen,
    selectedIndex,
    performSearch,
    handleKeyDown,
    selectResult,
    indexReady,
  }
}
