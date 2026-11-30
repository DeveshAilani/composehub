import type { ActiveSubjectSlug } from './subjects'

export interface TopicMeta {
  slug: string;
  title: string;
  module: string;
  subject?: ActiveSubjectSlug;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  tags: string[];
  prerequisites: string[];
  related: string[];
  interviewCount: number;
  order?: number;
}

export interface Module {
  slug: string;
  title: string;
  subject?: ActiveSubjectSlug;
  topics: TopicMeta[];
}

export interface ModuleWithMeta extends Module {
  // Extended module with full topic metadata
}

export interface SearchResult {
  slug: string;
  title: string;
  module: string;
  subject?: ActiveSubjectSlug;
  excerpt: string;
  tags: string[];
}

const composeModuleOrder = [
  'fundamentals',
  'ui-components',
  'layout-system',
  'material-theming',
  'state-management',
  'composition-recomposition',
  'lazy-lists',
  'side-effects',
  'navigation-architecture',
  'coroutines-flow',
  'data-networking',
  'animations-gestures',
  'modifier-internals',
  'runtime-internals',
  'compiler-stability',
  'performance',
  'testing-accessibility',
  'advanced-interview',
];

const kotlinModuleOrder = [
  'kotlin-fundamentals',
  'kotlin-null-safety',
  'kotlin-functions-lambdas',
  'kotlin-oop-classes',
  'kotlin-generics-variance',
  'kotlin-collections-sequences',
  'kotlin-extensions-dsl',
  'kotlin-inline-bytecode',
  'kotlin-error-handling',
  'kotlin-java-interop',
  'kotlin-coroutines-essentials',
  'kotlin-reflection-codegen',
  'kotlin-testing-kmp',
  'kotlin-interview-mastery',
];

const coroutinesInternalsModuleOrder = [
  'coroutines-threading-fundamentals',
  'coroutines-foundations',
  'coroutines-context-start',
  'coroutines-dispatchers',
  'coroutines-builders-scopes',
  'coroutines-job-lifecycle',
  'coroutines-cancellation-timeouts',
  'coroutines-exception-handling',
  'coroutines-synchronization',
  'coroutines-channels-select',
  'coroutines-flow-api',
  'coroutines-android-lifecycle',
  'coroutines-practical-patterns',
  'coroutines-testing-internals',
  'coroutines-interview-mastery',
];

const moduleLabels: Record<string, string> = {
  // Jetpack Compose modules (unchanged)
  'fundamentals': 'Compose Fundamentals',
  'ui-components': 'UI Elements & Forms',
  'layout-system': 'Layouts & Scaffold',
  'material-theming': 'Material Design & Theming',
  'state-management': 'State Management',
  'composition-recomposition': 'Composition & Recomposition',
  'lazy-lists': 'Lazy Lists & Grids',
  'side-effects': 'Side Effects & Lifecycle',
  'navigation-architecture': 'Navigation & Architecture',
  'coroutines-flow': 'Coroutines & Flow',
  'data-networking': 'Networking & Data Persistence',
  'animations-gestures': 'Animations & Gestures',
  'modifier-internals': 'Modifier Internals',
  'runtime-internals': 'Runtime Internals',
  'compiler-stability': 'Compiler & Stability',
  'performance': 'Performance Optimization',
  'testing-accessibility': 'Testing & Accessibility',
  'advanced-interview': 'Real-World Projects & Interview Prep',

  // Kotlin modules
  'kotlin-fundamentals': 'Kotlin Fundamentals & Type System',
  'kotlin-null-safety': 'Null Safety & Initialization',
  'kotlin-functions-lambdas': 'Functions, Lambdas & Scope Functions',
  'kotlin-oop-classes': 'OOP, Data, Sealed & Value Classes',
  'kotlin-generics-variance': 'Generics, Variance & Projections',
  'kotlin-collections-sequences': 'Collections & Lazy Sequences',
  'kotlin-extensions-dsl': 'Extensions, Delegation, Destructuring & DSLs',
  'kotlin-inline-bytecode': 'JVM/ART Memory, Inline & Compiler Internals',
  'kotlin-error-handling': 'Exceptions, Result & Error Contracts',
  'kotlin-java-interop': 'Java Interoperability & JVM Annotations',
  'kotlin-coroutines-essentials': 'Coroutines & Flow Essentials',
  'kotlin-reflection-codegen': 'Annotations, Reflection & KSP',
  'kotlin-testing-kmp': 'Kotlin Testing & Multiplatform (KMP)',
  'kotlin-interview-mastery': 'Coding Problems, Output Traps & Senior Q&A',

  // Coroutines & Internal modules
  'coroutines-threading-fundamentals': 'Threading, Pools, Locks & Memory Visibility',
  'coroutines-foundations': 'Coroutines Foundations & CPS State Machine',
  'coroutines-context-start': 'CoroutineContext & CoroutineStart Modes',
  'coroutines-dispatchers': 'Dispatchers & DefaultScheduler Internals',
  'coroutines-builders-scopes': 'Builders & Structured Concurrency Scopes',
  'coroutines-job-lifecycle': 'Job Lifecycle & JobSupport State Machine',
  'coroutines-cancellation-timeouts': 'Cancellation, Timeouts & Callback Bridges',
  'coroutines-exception-handling': 'Exception Propagation & Safety Traps',
  'coroutines-synchronization': 'Mutex, Semaphore & Thread Confinement',
  'coroutines-channels-select': 'Channel Internals & Select Expressions',
  'coroutines-flow-api': 'Flow API, Internals & Backpressure (StateFlow/SharedFlow)',
  'coroutines-android-lifecycle': 'Android Scopes, Lifecycle & ANR Safety',
  'coroutines-practical-patterns': 'Practical API Calls, Search, Pagination & MVI',
  'coroutines-testing-internals': 'Testing Coroutines & TestCoroutineScheduler',
  'coroutines-interview-mastery': 'Coding Problems, Traps & Senior Q&A',
};

export function getModuleOrder(subject: ActiveSubjectSlug = 'jetpack-compose'): string[] {
  if (subject === 'kotlin') return kotlinModuleOrder;
  if (subject === 'coroutines-internals') return coroutinesInternalsModuleOrder;
  return composeModuleOrder;
}

export function getAllModuleOrder(): string[] {
  return [...kotlinModuleOrder, ...coroutinesInternalsModuleOrder, ...composeModuleOrder];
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
        results.push({
          slug: topic.slug,
          title: topic.title,
          module: module.slug,
          subject: topic.subject,
          excerpt,
          tags: topic.tags,
        });
      }
    }
  }
  
  return results;
}

export function formatDurationHHMM(totalMinutes: number): string {
  const safeMinutes = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function formatTitle(titleOrSlug: string): string {
  if (titleOrSlug.includes(' ')) return titleOrSlug;
  return titleOrSlug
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

export function getDifficultyBg(difficulty: string): string {
  return `color-mix(in srgb, ${getDifficultyColor(difficulty)} 14%, transparent)`;
}

export function getDifficultyLabel(difficulty: string): string {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
}
