import type { Module } from './content';

export interface SearchIndex {
  topics: SearchIndexEntry[];
  lastBuilt: number;
}

export interface SearchIndexEntry {
  slug: string;
  title: string;
  module: string;
  moduleLabel: string;
  tags: string[];
  difficulty: string;
  content: string;
}

const STORAGE_KEY = 'composehub:search-index:v2';

function buildSearchIndex(modules: Module[]): SearchIndexEntry[] {
  const entries: SearchIndexEntry[] = [];
  
  for (const module of modules) {
    for (const topic of module.topics) {
      entries.push({
        slug: topic.slug,
        title: topic.title,
        module: module.slug,
        moduleLabel: module.title,
        tags: topic.tags,
        difficulty: topic.difficulty,
        content: `${topic.title} ${topic.tags.join(' ')} ${module.title}`,
      });
    }
  }
  
  return entries;
}

export function getSearchIndex(modules: Module[]): SearchIndexEntry[] {
  const expectedCount = modules.reduce((sum, m) => sum + m.topics.length, 0);
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const index: SearchIndex = JSON.parse(stored);
      if (
        index.lastBuilt &&
        Date.now() - index.lastBuilt < 86400000 &&
        index.topics.length === expectedCount
      ) {
        return index.topics;
      }
    }
  } catch {}
  
  const topics = buildSearchIndex(modules);
  const index: SearchIndex = { topics, lastBuilt: Date.now() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(index));
  } catch {}
  
  return topics;
}

export function searchIndex(index: SearchIndexEntry[], query: string, limit = 10) {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  const terms = lowerQuery.split(/\s+/).filter(t => t.length > 1);
  
  const scored = index.map(entry => {
    let score = 0;
    const searchText = `${entry.title} ${entry.tags.join(' ')} ${entry.moduleLabel}`.toLowerCase();
    
    for (const term of terms) {
      if (entry.slug.toLowerCase().includes(term)) score += 10;
      if (entry.title.toLowerCase().includes(term)) score += 8;
      if (entry.moduleLabel.toLowerCase().includes(term)) score += 5;
      if (entry.tags.some(t => t.toLowerCase().includes(term))) score += 6;
      if (searchText.includes(term)) score += 2;
      
      // Exact phrase bonus
      if (entry.title.toLowerCase() === lowerQuery) score += 50;
      if (entry.slug.toLowerCase() === lowerQuery) score += 40;
    }
    
    return { entry, score };
  });
  
  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => ({
      slug: s.entry.slug,
      title: s.entry.title,
      module: s.entry.module,
      excerpt: '',
      tags: s.entry.tags,
    }));
}

export function clearSearchIndex(): void {
  localStorage.removeItem(STORAGE_KEY);
}