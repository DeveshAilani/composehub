export type ActiveSubjectSlug = 'kotlin' | 'jetpack-compose' | 'coroutines-internals'

export type RoadmapCategory =
  | 'language-concurrency'
  | 'ui-architecture'
  | 'di-architecture'
  | 'jetpack-data'
  | 'networking'

export interface SubjectInfo {
  slug: string
  title: string
  shortTitle: string
  subtitle: string
  description: string
  badge: string
  status: 'ready' | 'coming-soon'
  category: RoadmapCategory
  categoryLabel: string
  route?: string
  startSlug?: string
  startButtonLabel?: string
  highlights: string[]
  accentLabel: string
}

export const ACTIVE_SUBJECT_STORAGE_KEY = 'droidhub:active-subject'

export const SUBJECTS: SubjectInfo[] = [
  {
    slug: 'kotlin',
    title: 'Kotlin',
    shortTitle: 'Kotlin',
    subtitle: 'Complete A–Z Language, JVM/ART Internals & Senior Interview Mastery',
    description:
      'Master Kotlin from fundamentals, OOP & functional internals to generics variance, JVM vs Android ART memory, data class/suspend CPS bytecode, K2 compiler, live coding problems, and output traps (5–10 YOE).',
    badge: 'Kotlin 2.x · Senior & Lead A–Z',
    status: 'ready',
    category: 'language-concurrency',
    categoryLabel: 'Language & Concurrency',
    route: '/subjects/kotlin',
    startSlug: 'kotlin-introduction-vs-java',
    startButtonLabel: 'Start with Kotlin Intro',
    highlights: ['OOP, FP & Variance', 'JVM/ART & Memory', 'CPS, K2 & Bytecode', 'Coding & Output Traps'],
    accentLabel: 'Core Language',
  },
  {
    slug: 'jetpack-compose',
    title: 'Jetpack Compose',
    shortTitle: 'Compose',
    subtitle: 'Declarative Android UI, Recomposition & Runtime Internals',
    description:
      'Learn Compose step-by-step—from core UI elements, layouts, and state hoisting to runtime internals, architecture, and Android interview prep with practical Lenskart app examples.',
    badge: 'Jetpack Compose Curriculum · Beginner to Senior',
    status: 'ready',
    category: 'ui-architecture',
    categoryLabel: 'UI & Architecture',
    route: '/subjects/jetpack-compose',
    startSlug: 'compose-basics',
    startButtonLabel: 'Start with Compose Basics',
    highlights: ['State Hoisting', 'Slot Table', 'Modifier Internals', 'Strong Skipping'],
    accentLabel: 'Declarative UI',
  },
  {
    slug: 'coroutines-internals',
    title: 'Coroutines & Flow',
    shortTitle: 'Coroutines',
    subtitle: 'Multithreading, CPS Bytecode, JobSupport, Flow API & Concurrency Mastery',
    description:
      'Master concurrency A–Z (5–10 YOE): Threads, ExecutorService & locks to CPS state machines, Dispatchers, JobSupport, SafeCollector & Flow backpressure, StateFlow/SharedFlow ring buffers, real-world search/pagination, coding problems & output traps.',
    badge: 'Threading, Coroutines & Flow · Senior A–Z',
    status: 'ready',
    category: 'language-concurrency',
    categoryLabel: 'Concurrency',
    route: '/subjects/coroutines-internals',
    startSlug: 'coroutines-process-threads-lifecycle',
    startButtonLabel: 'Start with Threading & Pools',
    highlights: ['Threading & Locks', 'CPS & JobSupport', 'Flow & Backpressure', 'Coding & Output Traps'],
    accentLabel: 'Concurrency',
  },
  {
    slug: 'flow-api',
    title: 'Flow API',
    shortTitle: 'Flow API',
    subtitle: 'Cold Streams, StateFlow, SharedFlow, Channels & Backpressure',
    description:
      'Understand Flow builders, operator fusion, flowOn context preservation, buffer vs conflate vs collectLatest, and how StateFlow compares to SharedFlow under the hood.',
    badge: 'Reactive Streams',
    status: 'coming-soon',
    category: 'language-concurrency',
    categoryLabel: 'Concurrency',
    highlights: ['Cold vs Hot', 'StateFlow Internals', 'Backpressure', 'Turbine Testing'],
    accentLabel: 'Reactive Streams',
  },
  {
    slug: 'threadpool',
    title: 'ThreadPool & Concurrency',
    shortTitle: 'ThreadPool',
    subtitle: 'Executors, Handler/Looper, Synchronization & ANR Prevention',
    description:
      'Master Java/Android threading foundations: ThreadPoolExecutor queues, work-stealing pools, Looper message queues, volatile vs atomic CAS, and deadlock debugging.',
    badge: 'JVM & Android Threads',
    status: 'coming-soon',
    category: 'language-concurrency',
    categoryLabel: 'Concurrency',
    highlights: ['ThreadPoolExecutor', 'Handler & Looper', 'Volatile & CAS', 'Thread Safety'],
    accentLabel: 'Concurrency',
  },
  {
    slug: 'dagger',
    title: 'Dagger 2',
    shortTitle: 'Dagger 2',
    subtitle: 'Compile-Time Dependency Graphs, Components & Custom Scopes',
    description:
      'Learn how Dagger generates Factory and Component classes at compile time, @Provides vs @Binds performance, Subcomponents, Multibindings, and memory-safe scoping.',
    badge: 'Dependency Injection',
    status: 'coming-soon',
    category: 'di-architecture',
    categoryLabel: 'DI & Architecture',
    highlights: ['@Component Graph', '@Binds vs @Provides', 'Subcomponents', 'Scoped Singletons'],
    accentLabel: 'DI Internals',
  },
  {
    slug: 'hilt',
    title: 'Hilt',
    shortTitle: 'Hilt',
    subtitle: 'Standard Android DI Containers, ViewModel Injection & Testing',
    description:
      'Understand Hilt component hierarchy (SingletonComponent to ViewModelComponent), @AndroidEntryPoint bytecode transforms, @EntryPoint bridges, and instrumented tests.',
    badge: 'Android DI',
    status: 'coming-soon',
    category: 'di-architecture',
    categoryLabel: 'DI & Architecture',
    highlights: ['Component Hierarchy', '@HiltViewModel', '@InstallIn', 'Test Doubles'],
    accentLabel: 'Android DI',
  },
  {
    slug: 'mvvm-architecture',
    title: 'MVVM Architecture',
    shortTitle: 'MVVM',
    subtitle: 'Unidirectional Data Flow, UiState Modeling & Lifecycle Boundaries',
    description:
      'Design rock-solid screens using ViewModel, immutable UiState sealed contracts, single-event delivery patterns, and SavedStateHandle survival across process death.',
    badge: 'App Architecture',
    status: 'coming-soon',
    category: 'di-architecture',
    categoryLabel: 'DI & Architecture',
    highlights: ['UDF Pattern', 'UiState Contracts', 'One-Time Events', 'SavedStateHandle'],
    accentLabel: 'Architecture',
  },
  {
    slug: 'mvvm-clean-architecture',
    title: 'MVVM Clean Architecture',
    shortTitle: 'Clean Arch',
    subtitle: 'Domain UseCases, Dependency Inversion & Multi-Module Scaling',
    description:
      'Structure scalable Android apps across Presentation, Domain, and Data layers—decoupling DTOs from domain models, avoiding over-engineering, and testing UseCases.',
    badge: 'Senior System Design',
    status: 'coming-soon',
    category: 'di-architecture',
    categoryLabel: 'DI & Architecture',
    highlights: ['Dependency Rule', 'UseCases & Mappers', 'Repository Pattern', 'Modularization'],
    accentLabel: 'System Design',
  },
  {
    slug: 'android-jetpack-components',
    title: 'Android Jetpack Components',
    shortTitle: 'Jetpack',
    subtitle: 'Lifecycle, WorkManager, Navigation, Paging 3 & DataStore',
    description:
      'Practical mastery of essential Jetpack libraries: LifecycleOwner/Observer internals, guaranteed background work with WorkManager, Paging 3 mediators, and Proto DataStore.',
    badge: 'Core Android SDK',
    status: 'coming-soon',
    category: 'jetpack-data',
    categoryLabel: 'Jetpack & Data',
    highlights: ['LifecycleOwner', 'WorkManager', 'Paging 3', 'DataStore'],
    accentLabel: 'Jetpack',
  },
  {
    slug: 'viewmodel-internals',
    title: 'How Does ViewModel Work Internally?',
    shortTitle: 'ViewModel',
    subtitle: 'ViewModelStore, NonConfigurationInstances & CreationExtras',
    description:
      'Trace exact AOSP internals: how ComponentActivity retains ViewModelStore across config changes, how FragmentManager scopes child ViewModels, and when onCleared() fires.',
    badge: 'AOSP Internals',
    status: 'coming-soon',
    category: 'jetpack-data',
    categoryLabel: 'Jetpack & Data',
    highlights: ['ViewModelStore', 'NonConfigInstances', 'ViewModelProvider', 'CreationExtras'],
    accentLabel: 'AOSP Internals',
  },
  {
    slug: 'build-your-own-livedata',
    title: 'Build Your Own LiveData',
    shortTitle: 'Custom LiveData',
    subtitle: 'Hands-On Lifecycle-Aware Observable & Sticky Event Internals',
    description:
      'Build a working LiveData from scratch—implementing LifecycleEventObserver wrappers, active observer counters, version tracking, setValue vs postValue, and SingleLiveEvent fixes.',
    badge: 'Build From Scratch',
    status: 'coming-soon',
    category: 'jetpack-data',
    categoryLabel: 'Jetpack & Data',
    highlights: ['LifecycleObserver', 'Version Gating', 'postValue Race', 'Event Wrapper'],
    accentLabel: 'Hands-On Build',
  },
  {
    slug: 'room-database',
    title: 'Room & SQLite Internals',
    shortTitle: 'Room DB',
    subtitle: 'KSP Codegen, InvalidationTracker, WAL Mode & Safe Migrations',
    description:
      'Go beyond @Entity and @Dao: inspect generated SQLite bindings, automatic Flow table invalidation, @Transaction atomicity, SQLite WAL locking, and schema auto-migrations.',
    badge: 'Local Persistence',
    status: 'coming-soon',
    category: 'jetpack-data',
    categoryLabel: 'Jetpack & Data',
    highlights: ['KSP Codegen', 'InvalidationTracker', 'WAL & Locking', 'DB Migrations'],
    accentLabel: 'Database',
  },
  {
    slug: 'networking-multipart-oauth',
    title: 'Networking: Multipart & OAuth 2.0',
    shortTitle: 'Multipart & OAuth',
    subtitle: 'Multipart/form-data Boundaries, Streaming Uploads & Token Refresh',
    description:
      'Understand HTTP wire-level Multipart boundaries for image/file uploads, OAuth 2.0 Authorization Code + PKCE flows, JWT rotation, and synchronized refresh without race conditions.',
    badge: 'Production Networking',
    status: 'coming-soon',
    category: 'networking',
    categoryLabel: 'Networking',
    highlights: ['Multipart Boundaries', 'OAuth 2.0 + PKCE', 'Token Refresh Lock', 'Certificate Pinning'],
    accentLabel: 'Networking',
  },
  {
    slug: 'retrofit-okhttp-internals',
    title: 'Retrofit & OkHttp Internals',
    shortTitle: 'Retrofit & OkHttp',
    subtitle: 'Dynamic Proxy, CallAdapter, Interceptor Chain & ConnectionPool',
    description:
      'Trace how Retrofit turns interfaces into HTTP calls via Proxy.newProxyInstance, and how OkHttp executes RealInterceptorChain, RetryAndFollowUp, Bridge, Cache, and Socket pooling.',
    badge: 'Library Internals',
    status: 'coming-soon',
    category: 'networking',
    categoryLabel: 'Networking',
    highlights: ['Dynamic Proxy', 'Interceptor Chain', 'ConnectionPool', 'HTTP Cache'],
    accentLabel: 'Library Internals',
  },
]

export const ACTIVE_SUBJECTS = SUBJECTS.filter((s) => s.status === 'ready')
export const COMING_SOON_SUBJECTS = SUBJECTS.filter((s) => s.status === 'coming-soon')

export function getSubjectBySlug(slug?: string): SubjectInfo | undefined {
  if (!slug) return undefined
  return SUBJECTS.find((s) => s.slug === slug)
}

export function isActiveSubjectSlug(slug?: string): slug is ActiveSubjectSlug {
  return slug === 'kotlin' || slug === 'jetpack-compose' || slug === 'coroutines-internals'
}

export function getSavedActiveSubject(): ActiveSubjectSlug {
  try {
    const saved = localStorage.getItem(ACTIVE_SUBJECT_STORAGE_KEY)
    if (saved && isActiveSubjectSlug(saved)) {
      return saved
    }
  } catch {}
  return 'jetpack-compose'
}

export function saveActiveSubject(subject: ActiveSubjectSlug): void {
  try {
    localStorage.setItem(ACTIVE_SUBJECT_STORAGE_KEY, subject)
  } catch {}
}
