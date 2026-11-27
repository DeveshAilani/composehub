export interface TopicMeta {
  slug: string;
  title: string;
  module: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  tags: string[];
  prerequisites: string[];
  related: string[];
  interviewCount: number;
}

export interface Module {
  slug: string;
  title: string;
  topics: TopicMeta[];
}

export interface ModuleWithMeta extends Module {
  // Extended module with full topic metadata
}

export interface SearchResult {
  slug: string;
  title: string;
  module: string;
  excerpt: string;
  tags: string[];
}

const moduleOrder = [
  'fundamentals',
  'composition-recomposition',
  'state-management',
  'side-effects',
  'runtime-internals',
  'compiler-stability',
  'modifier-internals',
  'layout-system',
  'lazy-lists',
  'navigation-architecture',
  'coroutines-flow',
  'performance',
  'animations-gestures',
  'testing-accessibility',
  'advanced-interview',
];

const moduleLabels: Record<string, string> = {
  'fundamentals': 'Fundamentals',
  'composition-recomposition': 'Composition & Recomposition',
  'state-management': 'State Management',
  'side-effects': 'Side Effects & Lifecycle',
  'runtime-internals': 'Runtime Internals',
  'compiler-stability': 'Compiler & Stability',
  'modifier-internals': 'Modifier Internals',
  'layout-system': 'Layout System',
  'lazy-lists': 'Lazy Lists & Grids',
  'navigation-architecture': 'Navigation & Architecture',
  'coroutines-flow': 'Coroutines & Flow',
  'performance': 'Performance Optimization',
  'animations-gestures': 'Animations & Gestures',
  'testing-accessibility': 'Testing & Accessibility',
  'advanced-interview': 'Advanced Interview Scenarios',
};

export function getModuleOrder(): string[] {
  return moduleOrder;
}

export function getModuleLabel(slug: string): string {
  return moduleLabels[slug] || slug;
}

export function getAllTopics(modules: Module[]): TopicMeta[] {
  return modules.flatMap(m => m.topics);
}

export function getTopicBySlug(modules: Module[], slug: string): TopicMeta | undefined {
  for (const module of modules) {
    const topic = module.topics.find(t => t.slug === slug);
    if (topic) return topic;
  }
  return undefined;
}

export function getAdjacentTopics(modules: Module[], currentSlug: string): { prev: TopicMeta | null; next: TopicMeta | null } {
  const allTopics = getAllTopics(modules);
  const currentIndex = allTopics.findIndex(t => t.slug === currentSlug);
  
  if (currentIndex === -1) return { prev: null, next: null };
  
  return {
    prev: currentIndex > 0 ? allTopics[currentIndex - 1] : null,
    next: currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null,
  };
}

export function getModuleBySlug(modules: Module[], slug: string): Module | undefined {
  return modules.find(m => m.slug === slug);
}

export function searchTopics(modules: Module[], query: string): SearchResult[] {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase();
  const results: SearchResult[] = [];
  
  for (const module of modules) {
    for (const topic of module.topics) {
      const titleMatch = topic.title.toLowerCase().includes(lowerQuery);
      const tagMatch = topic.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
      const slugMatch = topic.slug.toLowerCase().includes(lowerQuery);
      
      if (titleMatch || tagMatch || slugMatch) {
        let excerpt = '';
        // We'll extract excerpt from content if available
        results.push({
          slug: topic.slug,
          title: topic.title,
          module: module.slug,
          excerpt,
          tags: topic.tags,
        });
      }
    }
  }
  
  return results;
}

export function formatTitle(slug: string): string {
  return slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'beginner': return 'var(--color-accent)';
    case 'intermediate': return '#f59e0b';
    case 'advanced': return '#ef4444';
    default: return 'var(--color-fg-muted)';
  }
}

export function getDifficultyLabel(difficulty: string): string {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
}