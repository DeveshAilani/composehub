import type { ActiveSubjectSlug } from './subjects'

export interface TopicMeta {
  slug: string
  title: string
  module: string
  subject?: ActiveSubjectSlug
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedMinutes: number
  tags: string[]
  prerequisites: string[]
  related: string[]
  interviewCount: number
  isImportant?: boolean
  interviewQuestions?: string[]
  guideGroup?: string
  guideTopic?: string
  order?: number
}

export interface Module {
  slug: string
  title: string
  subject?: ActiveSubjectSlug
  topics: TopicMeta[]
}

export interface ModuleWithMeta extends Module {}

export interface SearchResult {
  slug: string
  title: string
  module: string
  subject?: ActiveSubjectSlug
  excerpt: string
  tags: string[]
  isImportant?: boolean
  interviewQuestions?: string[]
}

// Canonical 126-Topic Order matching docs/android-interview-topic-wise-guide.md (GROUP 01..19)
// Legacy module slugs for kotlin/coroutines/compose are appended during transition and automatically omitted once empty.
const SUBJECT_MODULE_ORDER: Record<ActiveSubjectSlug, string[]> = {
  kotlin: [
    '1-1-kotlin-fundamentals',
    '1-2-oop',
    '1-3-functional-programming',
    '1-4-advanced-kotlin',
    '1-5-kotlin-internals',
    '1-6-kotlin-interview-prep',
    // Legacy folders during Phase 2 migration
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
  ],
  'coroutines-internals': [
    '2-1-threading-fundamentals',
    '2-2-coroutines-fundamentals',
    '2-3-coroutines-internals',
    '2-4-flow-api',
    '2-5-practical-implementation',
    '2-6-interview-prep',
    // Legacy folders during Phase 2 migration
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
  ],
  'dependency-injection': [
    '3-1-di-fundamentals',
    '3-2-dagger',
    '3-3-hilt',
    '3-4-di-practical',
    '3-5-di-interview-prep',
  ],
  'android-internals': [
    '4-1-android-fundamentals',
    '4-2-app-components',
    '4-3-os-internals',
    '4-4-ui-fundamentals',
    '4-5-jetpack-components',
    '4-6-practical-implementation',
    '4-7-interview-prep',
  ],
  'architecture-patterns': [
    '5-1-design-principles',
    '5-2-design-patterns',
    '5-3-architecture-patterns',
    '5-4-mvvm-architecture',
    '5-5-clean-architecture',
    '5-6-multi-module-architecture',
    '5-7-viewmodel-internals',
    '5-8-architecture-projects',
    '5-9-architecture-interview-prep',
  ],
  'database-offline': [
    '6-1-database-fundamentals',
    '6-2-sqlite',
    '6-3-room-database',
    '6-4-datastore',
    '6-5-offline-first-architecture',
    '6-6-database-projects',
    '6-7-database-interview-prep',
  ],
  'networking-api': [
    '7-1-networking-fundamentals',
    '7-2-retrofit',
    '7-3-okhttp',
    '7-4-advanced-networking',
    '7-5-websockets',
    '7-6-networking-projects',
    '7-7-networking-interview-prep',
  ],
  'background-workmanager': [
    '8-1-background-fundamentals',
    '8-2-workmanager',
    '8-3-practical-implementation',
    '8-4-interview-prep',
  ],
  'jetpack-compose': [
    '9-1-compose-fundamentals',
    '9-2-compose-layouts-ui',
    '9-3-compose-state-management',
    '9-4-compose-side-effects',
    '9-5-compose-navigation',
    '9-6-compose-animations',
    '9-7-compose-internals',
    '9-8-compose-performance',
    '9-9-compose-testing',
    '9-10-compose-projects',
    '9-11-compose-interview-prep',
    // Legacy folders during Phase 2 migration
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
  ],
  'security-apk': [
    '10-1-security-fundamentals',
    '10-2-proguard-r8',
    '10-3-ndk-jni',
    '10-4-apk-aab-optimization',
    '10-5-security-interview-prep',
  ],
  'memory-leaks': [
    '11-1-memory-fundamentals',
    '11-2-memory-leaks',
    '11-3-leak-detection',
    '11-4-memory-optimization',
    '11-5-interview-prep',
  ],
  'testing-quality': [
    '12-1-testing-fundamentals',
    '12-2-unit-testing',
    '12-3-coroutine-flow-testing',
    '12-4-android-testing',
    '12-5-code-quality',
    '12-6-testing-projects',
  ],
  'machine-coding': [
    '13-1-machine-coding-fundamentals',
    '13-2-machine-coding-problems',
    '13-3-advanced-challenges',
    '13-4-machine-coding-interview-prep',
  ],
  'system-design': [
    '14-1-system-design-fundamentals',
    '14-2-whatsapp-design',
    '14-3-image-loading-library',
    '14-4-file-downloader-library',
    '14-5-networking-library',
    '14-6-caching-library',
    '14-7-instagram-stories',
    '14-8-nearby-friends',
    '14-9-location-sharing',
    '14-10-analytics-library',
    '14-11-deep-links-library',
    '14-12-additional-problems',
    '14-13-system-design-interview-prep',
  ],
  'advanced-android': [
    '15-1-dynamic-sdui',
    '15-2-native-vs-cross-platform',
    '15-3-websockets-realtime',
    '15-4-open-source-libraries',
  ],
  'performance-optimization': [
    '16-1-app-startup-optimization',
    '16-2-android-runtime-optimization',
    '16-3-ui-performance',
    '16-4-memory-performance',
    '16-5-network-performance',
    '16-6-battery-optimization',
    '16-7-profiling-tools',
    '16-8-performance-interview-prep',
  ],
  'dsa-algorithms': [
    '17-1-dsa-fundamentals',
    '17-2-arrays-strings',
    '17-3-linked-lists',
    '17-4-stack-queue',
    '17-5-hashing',
    '17-6-trees',
    '17-7-heap-trie',
    '17-8-graphs',
    '17-9-algorithms',
    '17-10-dsa-interview-prep',
  ],
  'career-interview': [
    '18-1-resume-building',
    '18-2-portfolio-building',
    '18-3-interview-preparation',
    '18-4-real-world-experience',
    '18-5-senior-lead-prep',
    '18-6-final-interview-prep',
  ],
  'ai-for-android': [
    '19-1-ai-fundamentals-llms',
    '19-2-ai-integration-android',
    '19-3-ai-coding-workflows',
  ],
}

const moduleLabels: Record<string, string> = {
  // GROUP 01
  '1-1-kotlin-fundamentals': '1.1 Kotlin Fundamentals',
  '1-2-oop': '1.2 Object-Oriented Programming',
  '1-3-functional-programming': '1.3 Functional Programming',
  '1-4-advanced-kotlin': '1.4 Advanced Kotlin',
  '1-5-kotlin-internals': '1.5 Kotlin Internals',
  '1-6-kotlin-interview-prep': '1.6 Kotlin Interview Preparation',

  // GROUP 02
  '2-1-threading-fundamentals': '2.1 Threading Fundamentals',
  '2-2-coroutines-fundamentals': '2.2 Kotlin Coroutines Fundamentals',
  '2-3-coroutines-internals': '2.3 Coroutines Internals',
  '2-4-flow-api': '2.4 Flow API',
  '2-5-practical-implementation': '2.5 Coroutines and Flow Practical Implementation',
  '2-6-interview-prep': '2.6 Coroutines and Flow Interview Preparation',

  // GROUP 03
  '3-1-di-fundamentals': '3.1 Dependency Injection Fundamentals',
  '3-2-dagger': '3.2 Dagger',
  '3-3-hilt': '3.3 Dagger Hilt',
  '3-4-di-practical': '3.4 DI Practical Implementation',
  '3-5-di-interview-prep': '3.5 DI Interview Preparation',

  // GROUP 04
  '4-1-android-fundamentals': '4.1 Android Fundamentals',
  '4-2-app-components': '4.2 Android Application Components',
  '4-3-os-internals': '4.3 Android OS Internals',
  '4-4-ui-fundamentals': '4.4 Android UI Fundamentals',
  '4-5-jetpack-components': '4.5 Android Jetpack Components',
  '4-6-practical-implementation': '4.6 Android Internals Practical Implementation',
  '4-7-interview-prep': '4.7 Android Interview Preparation',

  // GROUP 05
  '5-1-design-principles': '5.1 Software Design Principles',
  '5-2-design-patterns': '5.2 Design Patterns',
  '5-3-architecture-patterns': '5.3 Android Architecture Patterns',
  '5-4-mvvm-architecture': '5.4 MVVM Architecture',
  '5-5-clean-architecture': '5.5 Clean Architecture',
  '5-6-multi-module-architecture': '5.6 Multi-Module Architecture',
  '5-7-viewmodel-internals': '5.7 ViewModel Internals',
  '5-8-architecture-projects': '5.8 Architecture Practical Projects',
  '5-9-architecture-interview-prep': '5.9 Architecture Interview Preparation',

  // GROUP 06
  '6-1-database-fundamentals': '6.1 Database Fundamentals',
  '6-2-sqlite': '6.2 SQLite',
  '6-3-room-database': '6.3 Room Database',
  '6-4-datastore': '6.4 DataStore',
  '6-5-offline-first-architecture': '6.5 Offline-First Architecture',
  '6-6-database-projects': '6.6 Database Practical Projects',
  '6-7-database-interview-prep': '6.7 Database Interview Preparation',

  // GROUP 07
  '7-1-networking-fundamentals': '7.1 Networking Fundamentals',
  '7-2-retrofit': '7.2 Retrofit',
  '7-3-okhttp': '7.3 OkHttp',
  '7-4-advanced-networking': '7.4 Advanced Networking',
  '7-5-websockets': '7.5 WebSockets',
  '7-6-networking-projects': '7.6 Networking Practical Projects',
  '7-7-networking-interview-prep': '7.7 Networking Interview Preparation',

  // GROUP 08
  '8-1-background-fundamentals': '8.1 Background Processing Fundamentals',
  '8-2-workmanager': '8.2 WorkManager',
  '8-3-practical-implementation': '8.3 Practical Implementation',
  '8-4-interview-prep': '8.4 Interview Preparation',

  // GROUP 09
  '9-1-compose-fundamentals': '9.1 Compose Fundamentals',
  '9-2-compose-layouts-ui': '9.2 Compose Layouts and UI',
  '9-3-compose-state-management': '9.3 Compose State Management',
  '9-4-compose-side-effects': '9.4 Compose Side Effects',
  '9-5-compose-navigation': '9.5 Compose Navigation',
  '9-6-compose-animations': '9.6 Compose Animations',
  '9-7-compose-internals': '9.7 Compose Internals',
  '9-8-compose-performance': '9.8 Compose Performance Optimization',
  '9-9-compose-testing': '9.9 Compose Testing',
  '9-10-compose-projects': '9.10 Compose Practical Projects',
  '9-11-compose-interview-prep': '9.11 Compose Interview Preparation',

  // GROUP 10
  '10-1-security-fundamentals': '10.1 Android Security Fundamentals',
  '10-2-proguard-r8': '10.2 ProGuard and R8',
  '10-3-ndk-jni': '10.3 Android NDK and JNI',
  '10-4-apk-aab-optimization': '10.4 APK and AAB Optimization',
  '10-5-security-interview-prep': '10.5 Security and APK Interview Preparation',

  // GROUP 11
  '11-1-memory-fundamentals': '11.1 Memory Fundamentals',
  '11-2-memory-leaks': '11.2 Memory Leaks',
  '11-3-leak-detection': '11.3 Memory Leak Detection',
  '11-4-memory-optimization': '11.4 Memory Optimization',
  '11-5-interview-prep': '11.5 Interview Preparation',

  // GROUP 12
  '12-1-testing-fundamentals': '12.1 Testing Fundamentals',
  '12-2-unit-testing': '12.2 Unit Testing',
  '12-3-coroutine-flow-testing': '12.3 Coroutine and Flow Testing',
  '12-4-android-testing': '12.4 Android Testing',
  '12-5-code-quality': '12.5 Code Quality',
  '12-6-testing-projects': '12.6 Testing Practical Projects',

  // GROUP 13
  '13-1-machine-coding-fundamentals': '13.1 Machine Coding Fundamentals',
  '13-2-machine-coding-problems': '13.2 Android Machine Coding Problems',
  '13-3-advanced-challenges': '13.3 Advanced Implementation Challenges',
  '13-4-machine-coding-interview-prep': '13.4 Machine Coding Interview Preparation',

  // GROUP 14
  '14-1-system-design-fundamentals': '14.1 System Design Fundamentals',
  '14-2-whatsapp-design': '14.2 WhatsApp System Design',
  '14-3-image-loading-library': '14.3 Image Loading Library Design',
  '14-4-file-downloader-library': '14.4 File Downloader Library Design',
  '14-5-networking-library': '14.5 Networking Library Design',
  '14-6-caching-library': '14.6 Caching Library Design',
  '14-7-instagram-stories': '14.7 Instagram Stories Design',
  '14-8-nearby-friends': '14.8 Nearby Friends App Design',
  '14-9-location-sharing': '14.9 Location Sharing App Design',
  '14-10-analytics-library': '14.10 Analytics Library Design',
  '14-11-deep-links-library': '14.11 Deep Links Library Design',
  '14-12-additional-problems': '14.12 Additional System Design Problems',
  '14-13-system-design-interview-prep': '14.13 System Design Interview Preparation',

  // GROUP 15
  '15-1-dynamic-sdui': '15.1 Dynamic UI and Server-Driven UI',
  '15-2-native-vs-cross-platform': '15.2 Native vs Cross-Platform Development',
  '15-3-websockets-realtime': '15.3 WebSockets and Real-Time Systems',
  '15-4-open-source-libraries': '15.4 Open Source Library Development',

  // GROUP 16
  '16-1-app-startup-optimization': '16.1 App Startup Optimization',
  '16-2-android-runtime-optimization': '16.2 Android Runtime Optimization',
  '16-3-ui-performance': '16.3 UI Performance Optimization',
  '16-4-memory-performance': '16.4 Memory Performance',
  '16-5-network-performance': '16.5 Network Performance',
  '16-6-battery-optimization': '16.6 Battery Optimization',
  '16-7-profiling-tools': '16.7 Performance Profiling Tools',
  '16-8-performance-interview-prep': '16.8 Performance Interview Preparation',

  // GROUP 17
  '17-1-dsa-fundamentals': '17.1 DSA Fundamentals',
  '17-2-arrays-strings': '17.2 Arrays and Strings',
  '17-3-linked-lists': '17.3 Linked Lists',
  '17-4-stack-queue': '17.4 Stack and Queue',
  '17-5-hashing': '17.5 Hashing',
  '17-6-trees': '17.6 Trees',
  '17-7-heap-trie': '17.7 Heap and Trie',
  '17-8-graphs': '17.8 Graphs',
  '17-9-algorithms': '17.9 Algorithms',
  '17-10-dsa-interview-prep': '17.10 DSA Interview Preparation',

  // GROUP 18
  '18-1-resume-building': '18.1 Resume Building',
  '18-2-portfolio-building': '18.2 Portfolio Building',
  '18-3-interview-preparation': '18.3 Interview Preparation',
  '18-4-real-world-experience': '18.4 Real-World Experience Questions',
  '18-5-senior-lead-prep': '18.5 Senior and Lead Developer Preparation',
  '18-6-final-interview-prep': '18.6 Final Interview Preparation',

  // GROUP 19
  '19-1-ai-fundamentals-llms': '19.1 AI Fundamentals and LLMs',
  '19-2-ai-integration-android': '19.2 AI Integration in Android',
  '19-3-ai-coding-workflows': '19.3 AI Coding Tools and Engineering Workflows',

  // Legacy labels preserved during Phase 2 migration
  fundamentals: 'Compose Fundamentals',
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
  performance: 'Performance Optimization',
  'testing-accessibility': 'Testing & Accessibility',
  'advanced-interview': 'Real-World Projects & Interview Prep',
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
}

export function getModuleOrder(subject: ActiveSubjectSlug = 'kotlin'): string[] {
  return SUBJECT_MODULE_ORDER[subject] || []
}

export function getAllModuleOrder(): string[] {
  return Object.values(SUBJECT_MODULE_ORDER).flat()
}

export function getModuleLabel(slug: string): string {
  return moduleLabels[slug] || slug
}

export function getAllTopics(modules: Module[]): TopicMeta[] {
  return modules.flatMap((m) => m.topics)
}

export function getTopicBySlug(modules: Module[], slug: string): TopicMeta | undefined {
  for (const module of modules) {
    const topic = module.topics.find((t) => t.slug === slug)
    if (topic) return topic
  }
  return undefined
}

export function getAdjacentTopics(
  modules: Module[],
  currentSlug: string
): { prev: TopicMeta | null; next: TopicMeta | null } {
  const allTopics = getAllTopics(modules)
  const currentIndex = allTopics.findIndex((t) => t.slug === currentSlug)
  if (currentIndex === -1) return { prev: null, next: null }

  return {
    prev: currentIndex > 0 ? allTopics[currentIndex - 1] : null,
    next: currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null,
  }
}

export function getModuleBySlug(modules: Module[], slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug)
}

export function isTopicImportant(topic?: Pick<TopicMeta, 'isImportant' | 'interviewQuestions'>): boolean {
  if (!topic) return false
  return Boolean(topic.isImportant || (topic.interviewQuestions && topic.interviewQuestions.length > 0))
}

export function searchTopics(modules: Module[], query: string): SearchResult[] {
  if (!query.trim()) return []

  const lowerQuery = query.toLowerCase()
  const results: SearchResult[] = []

  for (const module of modules) {
    for (const topic of module.topics) {
      const titleMatch = topic.title.toLowerCase().includes(lowerQuery)
      const tagMatch = topic.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
      const slugMatch = topic.slug.toLowerCase().includes(lowerQuery)
      const qMatch = (topic.interviewQuestions || []).some((q) => q.toLowerCase() === lowerQuery)

      if (titleMatch || tagMatch || slugMatch || qMatch) {
        results.push({
          slug: topic.slug,
          title: topic.title,
          module: module.slug,
          subject: topic.subject,
          excerpt: '',
          tags: topic.tags,
          isImportant: isTopicImportant(topic),
          interviewQuestions: topic.interviewQuestions,
        })
      }
    }
  }

  return results
}

export function formatDurationHHMM(totalMinutes: number): string {
  const safeMinutes = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(safeMinutes / 60)
  const mins = safeMinutes % 60
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
}

export function formatTitle(titleOrSlug: string): string {
  if (titleOrSlug.includes(' ')) return titleOrSlug
  return titleOrSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'beginner':
      return 'var(--color-accent)'
    case 'intermediate':
      return '#f59e0b'
    case 'advanced':
      return '#ef4444'
    default:
      return 'var(--color-fg-muted)'
  }
}

export function getDifficultyBg(difficulty: string): string {
  return `color-mix(in srgb, ${getDifficultyColor(difficulty)} 14%, transparent)`
}

export function getDifficultyLabel(difficulty: string): string {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
}
