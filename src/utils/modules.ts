import type { ComponentType } from 'react'
import { getModuleLabel, getModuleOrder, type Module, type TopicMeta } from './content'

export interface MDXModule {
  default: ComponentType<Record<string, unknown>>
  meta?: TopicMeta
}

const modulesGlob = import.meta.glob('../content/modules/**/*.mdx', { eager: true })

let cachedModules: Module[] | null = null
const topicComponentMap = new Map<string, MDXModule>()

export function getOrderedModules(): Module[] {
  if (cachedModules) return cachedModules

  const moduleMap = new Map<string, Module>()

  Object.entries(modulesGlob).forEach(([path, mod]) => {
    const match = path.match(/modules\/([^/]+)\/([^/]+)\.mdx$/)
    if (!match) return
    const [, moduleSlug, topicSlug] = match
    const mdxMod = mod as MDXModule

    topicComponentMap.set(topicSlug, mdxMod)

    const topicMeta: TopicMeta = mdxMod.meta || {
      slug: topicSlug,
      title: topicSlug,
      module: moduleSlug,
      difficulty: 'intermediate',
      estimatedMinutes: 10,
      tags: [],
      prerequisites: [],
      related: [],
      interviewCount: 0,
    }

    if (!moduleMap.has(moduleSlug)) {
      moduleMap.set(moduleSlug, {
        slug: moduleSlug,
        title: getModuleLabel(moduleSlug),
        topics: [],
      })
    }
    moduleMap.get(moduleSlug)!.topics.push(topicMeta)
  })

  for (const mod of moduleMap.values()) {
    mod.topics.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title))
  }

  cachedModules = getModuleOrder()
    .map((slug) => moduleMap.get(slug))
    .filter((m): m is Module => m !== undefined)

  return cachedModules
}

export function getTopicMdxModule(slug: string): MDXModule | undefined {
  getOrderedModules()
  return topicComponentMap.get(slug)
}

export function getTopicMetaMap(): Record<string, TopicMeta> {
  const modules = getOrderedModules()
  const map: Record<string, TopicMeta> = {}
  for (const mod of modules) {
    for (const topic of mod.topics) {
      map[topic.slug] = topic
    }
  }
  return map
}
