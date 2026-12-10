import { isTopicImportant, type Module, type SearchResult } from './content'
import type { ActiveSubjectSlug } from './subjects'

export interface SearchIndex {
  topics: SearchIndexEntry[]
  lastBuilt: number
}

export interface SearchIndexEntry {
  slug: string
  title: string
  module: string
  moduleLabel: string
  subject?: ActiveSubjectSlug
  tags: string[]
  difficulty: string
  isImportant: boolean
  interviewQuestions: string[]
  content: string
}

const STORAGE_KEY = 'droidhub:search-index:v4'

function buildSearchIndex(modules: Module[]): SearchIndexEntry[] {
  const entries: SearchIndexEntry[] = []

  for (const module of modules) {
    for (const topic of module.topics) {
      const qs = topic.interviewQuestions || []
      const important = isTopicImportant(topic)
      entries.push({
        slug: topic.slug,
        title: topic.title,
        module: module.slug,
        moduleLabel: module.title,
        subject: topic.subject ?? module.subject,
        tags: topic.tags,
        difficulty: topic.difficulty,
        isImportant: important,
        interviewQuestions: qs,
        content: `${topic.title} ${topic.tags.join(' ')} ${module.title} ${qs.join(' ')}`,
      })
    }
  }

  return entries
}

export function getSearchIndex(modules: Module[]): SearchIndexEntry[] {
  const expectedCount = modules.reduce((sum, m) => sum + m.topics.length, 0)
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const index: SearchIndex = JSON.parse(stored)
      if (
        index.lastBuilt &&
        Date.now() - index.lastBuilt < 86400000 &&
        index.topics.length === expectedCount &&
        index.topics.every((t) => Boolean(t.subject) && typeof t.isImportant === 'boolean')
      ) {
        return index.topics
      }
    }
  } catch {}

  const topics = buildSearchIndex(modules)
  const index: SearchIndex = { topics, lastBuilt: Date.now() }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(index))
  } catch {}

  return topics
}

export function searchIndex(
  index: SearchIndexEntry[],
  query: string,
  limit = 16,
  subjectFilter: 'all' | ActiveSubjectSlug = 'all',
  importantOnly = false
): SearchResult[] {
  const trimmed = query.trim()
  let scoped =
    subjectFilter === 'all' ? index : index.filter((entry) => entry.subject === subjectFilter)
  if (importantOnly) {
    scoped = scoped.filter((entry) => entry.isImportant)
  }

  if (!trimmed) {
    if (!importantOnly) return []
    return scoped.slice(0, limit).map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      module: entry.module,
      subject: entry.subject,
      excerpt: '',
      tags: entry.tags,
      isImportant: entry.isImportant,
      interviewQuestions: entry.interviewQuestions,
    }))
  }

  const lowerQuery = trimmed.toLowerCase()
  const terms = lowerQuery.split(/\s+/).filter((t) => t.length > 1)
  const effectiveTerms = terms.length > 0 ? terms : [lowerQuery]

  const scored = scoped.map((entry) => {
    let score = 0
    const searchText =
      `${entry.title} ${entry.tags.join(' ')} ${entry.moduleLabel} ${entry.interviewQuestions.join(' ')}`.toLowerCase()

    for (const term of effectiveTerms) {
      if (entry.interviewQuestions.some((q) => q.toLowerCase() === term)) score += 60
      if (entry.slug.toLowerCase().includes(term)) score += 10
      if (entry.title.toLowerCase().includes(term)) score += 8
      if (entry.moduleLabel.toLowerCase().includes(term)) score += 5
      if (entry.tags.some((t) => t.toLowerCase().includes(term))) score += 6
      if (searchText.includes(term)) score += 2

      if (entry.title.toLowerCase() === lowerQuery) score += 50
      if (entry.slug.toLowerCase() === lowerQuery) score += 40
    }

    if (score > 0 && entry.isImportant) score += 2

    return { entry, score }
  })

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => ({
      slug: s.entry.slug,
      title: s.entry.title,
      module: s.entry.module,
      subject: s.entry.subject,
      excerpt: '',
      tags: s.entry.tags,
      isImportant: s.entry.isImportant,
      interviewQuestions: s.entry.interviewQuestions,
    }))
}

export function clearSearchIndex(): void {
  localStorage.removeItem(STORAGE_KEY)
}
