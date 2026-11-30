import type { ComponentType } from 'react'
import { getModuleLabel, getModuleOrder, type Module, type TopicMeta } from './content'
import type { ActiveSubjectSlug } from './subjects'

export interface MDXModule {
  default: ComponentType<Record<string, unknown>>
  meta?: TopicMeta
}

export interface TopicEntry {
  topic: TopicMeta
  mdx: MDXModule
  subject: ActiveSubjectSlug
}

const composeGlob = import.meta.glob('../content/modules/**/*.mdx', { eager: true })
const kotlinGlob = import.meta.glob('../content/kotlin/**/*.mdx', { eager: true })
const coroutinesGlob = import.meta.glob('../content/coroutines/**/*.mdx', { eager: true })

const cachedBySubject = new Map<ActiveSubjectSlug, Module[]>()
const topicEntryMap = new Map<string, TopicEntry>()

function loadSubjectModules(
  globEntries: Record<string, unknown>,
  pathRegex: RegExp,
  subject: ActiveSubjectSlug
): Module[] {
  const existing = cachedBySubject.get(subject)
  if (existing) return existing

  const moduleMap = new Map<string, Module>()

  Object.entries(globEntries).forEach(([path, mod]) => {
    const match = path.match(pathRegex)
    if (!match) return
    const [, moduleSlug, topicSlug] = match
    const mdxMod = mod as MDXModule

    const topicMeta: TopicMeta = {
      ...(mdxMod.meta || {
        slug: topicSlug,
        title: topicSlug,
        module: moduleSlug,
        difficulty: 'intermediate',
        estimatedMinutes: 10,
        tags: [],
        prerequisites: [],
        related: [],
        interviewCount: 0,
      }),
      subject,
    }

    topicEntryMap.set(topicMeta.slug, { topic: topicMeta, mdx: mdxMod, subject })

    if (!moduleMap.has(moduleSlug)) {
      moduleMap.set(moduleSlug, {
        slug: moduleSlug,
        title: getModuleLabel(moduleSlug),
        subject,
        topics: [],
      })
    }
    moduleMap.get(moduleSlug)!.topics.push(topicMeta)
  })

  for (const mod of moduleMap.values()) {
    mod.topics.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title))
  }

  const ordered = getModuleOrder(subject)
    .map((slug) => moduleMap.get(slug))
    .filter((m): m is Module => m !== undefined)

  cachedBySubject.set(subject, ordered)
  return ordered
}

export function getModulesBySubject(subject: ActiveSubjectSlug): Module[] {
  if (subject === 'kotlin') {
    return loadSubjectModules(kotlinGlob, /kotlin\/([^/]+)\/([^/]+)\.mdx$/, 'kotlin')
  }
  if (subject === 'coroutines-internals') {
    return loadSubjectModules(
      coroutinesGlob,
      /coroutines\/([^/]+)\/([^/]+)\.mdx$/,
      'coroutines-internals'
    )
  }
  return loadSubjectModules(composeGlob, /modules\/([^/]+)\/([^/]+)\.mdx$/, 'jetpack-compose')
}

export function getAllSubjectModules(): Module[] {
  return [
    ...getModulesBySubject('kotlin'),
    ...getModulesBySubject('coroutines-internals'),
    ...getModulesBySubject('jetpack-compose'),
  ]
}

export function getOrderedModules(subject: ActiveSubjectSlug = 'jetpack-compose'): Module[] {
  return getModulesBySubject(subject)
}

export function getTopicEntry(slug: string): TopicEntry | undefined {
  getAllSubjectModules()
  return topicEntryMap.get(slug)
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
