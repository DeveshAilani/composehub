import type { ComponentType } from 'react'
import {
  getModuleLabel,
  getModuleOrder,
  isTopicImportant,
  type Module,
  type TopicMeta,
} from './content'
import {
  SUBJECTS,
  getSubjectByContentDir,
  type ActiveSubjectSlug,
} from './subjects'

export interface MDXModule {
  default: ComponentType<Record<string, unknown>>
  meta?: TopicMeta
}

export interface TopicEntry {
  topic: TopicMeta
  mdx: MDXModule
  subject: ActiveSubjectSlug
}

/**
 * Legacy slug redirects if any historical topic slug is merged or renamed during Group reorganization.
 * Preserves deep links and user bookmarks/progress.
 */
export const TOPIC_SLUG_ALIASES: Record<string, string> = {}

const allContentGlob = import.meta.glob('../content/**/*.mdx', { eager: true })

const cachedBySubject = new Map<ActiveSubjectSlug, Module[]>()
const topicEntryMap = new Map<string, TopicEntry>()
let initialized = false

function ensureLoaded(): void {
  if (initialized) return
  initialized = true

  const modulesBySubject = new Map<ActiveSubjectSlug, Map<string, Module>>()
  for (const subj of SUBJECTS) {
    modulesBySubject.set(subj.slug, new Map())
  }

  Object.entries(allContentGlob).forEach(([filePath, mod]) => {
    const match = filePath.match(/\.\.\/content\/([^/]+)\/([^/]+)\/([^/]+)\.mdx$/)
    if (!match) return
    const [, contentDir, moduleSlug, topicSlug] = match
    const subject = getSubjectByContentDir(contentDir)
    if (!subject) return

    const mdxMod = mod as MDXModule
    const rawMeta = mdxMod.meta || {
      slug: topicSlug,
      title: topicSlug,
      module: moduleSlug,
      difficulty: 'intermediate' as const,
      estimatedMinutes: 10,
      tags: [],
      prerequisites: [],
      related: [],
      interviewCount: 0,
    }

    const interviewQuestions = rawMeta.interviewQuestions || []
    const important = isTopicImportant({
      isImportant: rawMeta.isImportant,
      interviewQuestions,
    })

    const topicMeta: TopicMeta = {
      ...rawMeta,
      subject,
      interviewQuestions,
      isImportant: important,
      interviewCount:
        interviewQuestions.length > 0 ? interviewQuestions.length : rawMeta.interviewCount ?? 0,
    }

    topicEntryMap.set(topicMeta.slug, { topic: topicMeta, mdx: mdxMod, subject })

    const subjectModuleMap = modulesBySubject.get(subject)!
    if (!subjectModuleMap.has(moduleSlug)) {
      subjectModuleMap.set(moduleSlug, {
        slug: moduleSlug,
        title: getModuleLabel(moduleSlug),
        subject,
        topics: [],
      })
    }
    subjectModuleMap.get(moduleSlug)!.topics.push(topicMeta)
  })

  for (const subj of SUBJECTS) {
    const moduleMap = modulesBySubject.get(subj.slug)!
    for (const mod of moduleMap.values()) {
      mod.topics.sort(
        (a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title)
      )
    }

    const orderList = getModuleOrder(subj.slug)
    const ordered: Module[] = []
    const seen = new Set<string>()
    for (const slug of orderList) {
      const m = moduleMap.get(slug)
      if (m) {
        ordered.push(m)
        seen.add(slug)
      }
    }
    // Append any unconfigured directories safely sorted by slug
    for (const [slug, m] of [...moduleMap.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      if (!seen.has(slug)) ordered.push(m)
    }

    cachedBySubject.set(subj.slug, ordered)
  }
}

export function resolveTopicSlug(slug: string): string {
  return TOPIC_SLUG_ALIASES[slug] || slug
}

export function getModulesBySubject(subject: ActiveSubjectSlug): Module[] {
  ensureLoaded()
  return cachedBySubject.get(subject) || []
}

export function getAllSubjectModules(): Module[] {
  ensureLoaded()
  return SUBJECTS.flatMap((s) => getModulesBySubject(s.slug))
}

export function getOrderedModules(subject: ActiveSubjectSlug = 'kotlin'): Module[] {
  return getModulesBySubject(subject)
}

export function getTopicEntry(slug: string): TopicEntry | undefined {
  ensureLoaded()
  const resolved = resolveTopicSlug(slug)
  return topicEntryMap.get(resolved)
}

export function getTopicMdxModule(slug: string): MDXModule | undefined {
  return getTopicEntry(slug)?.mdx
}

export function getTopicMetaMap(subject?: ActiveSubjectSlug): Record<string, TopicMeta> {
  const modules = subject ? getModulesBySubject(subject) : getAllSubjectModules()
  const map: Record<string, TopicMeta> = {}
  for (const mod of modules) {
    for (const topic of mod.topics) {
      map[topic.slug] = topic
    }
  }
  return map
}
