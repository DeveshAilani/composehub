export type ActiveSubjectSlug =
  | 'kotlin'
  | 'coroutines-internals'
  | 'dependency-injection'
  | 'android-internals'
  | 'architecture-patterns'
  | 'database-offline'
  | 'networking-api'
  | 'background-workmanager'
  | 'jetpack-compose'
  | 'security-apk'
  | 'memory-leaks'
  | 'testing-quality'
  | 'machine-coding'
  | 'system-design'
  | 'advanced-android'
  | 'performance-optimization'
  | 'dsa-algorithms'
  | 'career-interview'
  | 'ai-for-android'

export type PriorityTier = 'critical' | 'high' | 'modern'

export type RoadmapCategory =
  | 'language-concurrency'
  | 'ui-architecture'
  | 'di-architecture'
  | 'jetpack-data'
  | 'networking'
  | 'system-career'

export interface SubjectInfo {
  slug: ActiveSubjectSlug
  groupNumber: number
  groupCode: string
  contentDir: string
  guideRange: string
  priority: PriorityTier
  priorityLabel: string
  title: string
  shortTitle: string
  subtitle: string
  description: string
  badge: string
  status: 'ready' | 'coming-soon'
  category: RoadmapCategory
  categoryLabel: string
  route: string
  startSlug: string
  startButtonLabel: string
  highlights: string[]
  accentLabel: string
}

export const ACTIVE_SUBJECT_STORAGE_KEY = 'droidhub:active-subject'

export const SUBJECTS: SubjectInfo[] = [
  {
    slug: 'kotlin',
    groupNumber: 1,
    groupCode: 'GROUP 01',
    contentDir: 'kotlin',
    guideRange: '1.1–1.6',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Kotlin Programming',
    shortTitle: 'Kotlin',
    subtitle: 'Fundamentals, OOP, Functional, Advanced, Internals & Interview Prep',
    description:
      'Master Kotlin end to end: val/var/const, equality, OOP & sealed classes, inline/noinline/crossinline/reified, scope functions, delegates, JVM/ART bytecode, and Q1–Q8.',
    badge: 'Group 01 · 1.1–1.6 · Critical',
    status: 'ready',
    category: 'language-concurrency',
    categoryLabel: 'Language & Concurrency',
    route: '/subjects/kotlin',
    startSlug: 'kotlin-introduction-vs-java',
    startButtonLabel: 'Start Group 01: Kotlin',
    highlights: ['val vs const & Equality', 'Sealed & OOP', 'Inline & Reified', 'Delegates & Internals'],
    accentLabel: 'Group 01 · Critical',
  },
  {
    slug: 'coroutines-internals',
    groupNumber: 2,
    groupCode: 'GROUP 02',
    contentDir: 'coroutines',
    guideRange: '2.1–2.6',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Multithreading, Coroutines & Flow',
    shortTitle: 'Coroutines & Flow',
    subtitle: 'Threading, Coroutines, CPS Internals, Flow API & Practical Patterns',
    description:
      'Master concurrency from threads, pools, and locks to structured concurrency, cancellation, CPS state machines, StateFlow/SharedFlow, backpressure operators, and Q9–Q20.',
    badge: 'Group 02 · 2.1–2.6 · Critical',
    status: 'ready',
    category: 'language-concurrency',
    categoryLabel: 'Language & Concurrency',
    route: '/subjects/coroutines-internals',
    startSlug: 'coroutines-process-threads-lifecycle',
    startButtonLabel: 'Start Group 02: Coroutines',
    highlights: ['Structured Concurrency', 'Cancellation & Scopes', 'Flow Operators', 'StateFlow vs SharedFlow'],
    accentLabel: 'Group 02 · Critical',
  },
  {
    slug: 'dependency-injection',
    groupNumber: 3,
    groupCode: 'GROUP 03',
    contentDir: 'dependency-injection',
    guideRange: '3.1–3.5',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Dependency Injection – Dagger & Hilt',
    shortTitle: 'Dagger & Hilt',
    subtitle: 'DI Fundamentals, Dagger 2 Graphs, Hilt Scopes & Multi-Module Wiring',
    description:
      'Understand IoC, @Provides vs @Binds, Dagger component graphs, Hilt component lifetimes, @HiltViewModel, EntryPoints, testing, and Q35.',
    badge: 'Group 03 · 3.1–3.5 · Critical',
    status: 'ready',
    category: 'di-architecture',
    categoryLabel: 'DI & Architecture',
    route: '/subjects/dependency-injection',
    startSlug: 'di-fundamentals-ioc',
    startButtonLabel: 'Start Group 03: DI',
    highlights: ['DI vs Service Locator', 'Dagger Codegen', 'Hilt Scopes', 'Dagger vs Hilt'],
    accentLabel: 'Group 03 · Critical',
  },
  {
    slug: 'android-internals',
    groupNumber: 4,
    groupCode: 'GROUP 04',
    contentDir: 'android-internals',
    guideRange: '4.1–4.7',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Android Fundamentals & Internals',
    shortTitle: 'Android Internals',
    subtitle: 'OS Architecture, Components, Zygote/Looper, UI Views & Jetpack Core',
    description:
      'Learn Zygote/ART startup, Activity & Fragment lifecycles, Process Death, Services, Handler/Looper/MessageQueue, Binder IPC, Custom Views, Paging 3, and Q21–Q25, Q27–Q28, Q30, Q50.',
    badge: 'Group 04 · 4.1–4.7 · Critical',
    status: 'ready',
    category: 'jetpack-data',
    categoryLabel: 'Android & Jetpack',
    route: '/subjects/android-internals',
    startSlug: 'android-os-art-zygote',
    startButtonLabel: 'Start Group 04: Android',
    highlights: ['Activity & Fragment', 'Looper & Handler', 'Process Death', 'App Startup & Paging 3'],
    accentLabel: 'Group 04 · Critical',
  },
  {
    slug: 'architecture-patterns',
    groupNumber: 5,
    groupCode: 'GROUP 05',
    contentDir: 'architecture-patterns',
    guideRange: '5.1–5.9',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Android Architecture & Design Patterns',
    shortTitle: 'Architecture & Patterns',
    subtitle: 'SOLID, 14 GoF/Android Patterns, MVVM, MVI, Clean Arch & Multi-Module',
    description:
      'Deep mastery of SOLID, Creational/Structural/Behavioral patterns (Factory variants, Strategy, State, Chain of Responsibility, Decorator, Repository), MVVM vs MVI, ViewModel internals, and Q31–Q34, Q36–Q37, Q105–Q127.',
    badge: 'Group 05 · 5.1–5.9 · Critical',
    status: 'ready',
    category: 'di-architecture',
    categoryLabel: 'DI & Architecture',
    route: '/subjects/architecture-patterns',
    startSlug: 'arch-solid-design-principles',
    startButtonLabel: 'Start Group 05: Architecture',
    highlights: ['SOLID & Patterns', 'Factory & Strategy', 'MVVM vs Clean vs MVI', 'Multi-Module & Q105–Q127'],
    accentLabel: 'Group 05 · Critical',
  },
  {
    slug: 'database-offline',
    groupNumber: 6,
    groupCode: 'GROUP 06',
    contentDir: 'database-offline',
    guideRange: '6.1–6.7',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Database & Offline-First Architecture',
    shortTitle: 'Database & Offline',
    subtitle: 'SQL, SQLite Internals, Room, DataStore, Caching & SSOT Sync',
    description:
      'Master SQLite WAL mode, Room KSP/Relations/Migrations, Preferences & Proto DataStore, Single Source of Truth, multi-layer caching, conflict resolution, and Q47–Q48.',
    badge: 'Group 06 · 6.1–6.7 · High',
    status: 'ready',
    category: 'jetpack-data',
    categoryLabel: 'Android & Jetpack',
    route: '/subjects/database-offline',
    startSlug: 'db-fundamentals-sql-joins-normalization',
    startButtonLabel: 'Start Group 06: Database',
    highlights: ['SQLite & Room', 'DataStore vs Prefs', 'Offline-First SSOT', 'Multi-Layer Caching'],
    accentLabel: 'Group 06 · High',
  },
  {
    slug: 'networking-api',
    groupNumber: 7,
    groupCode: 'GROUP 07',
    contentDir: 'networking-api',
    guideRange: '7.1–7.7',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Networking & API Integration',
    shortTitle: 'Networking & APIs',
    subtitle: 'HTTP/OAuth 2.0, Retrofit, OkHttp Interceptors, Idempotency & WebSockets',
    description:
      'Trace Retrofit Dynamic Proxy vs OkHttp RealInterceptorChain, OAuth 2.0/JWT token refresh locks, Multipart uploads, payment idempotency, WebSockets, and Q46, Q49, Q51.',
    badge: 'Group 07 · 7.1–7.7 · High',
    status: 'ready',
    category: 'networking',
    categoryLabel: 'Networking',
    route: '/subjects/networking-api',
    startSlug: 'networking-http-rest-oauth-multipart',
    startButtonLabel: 'Start Group 07: Networking',
    highlights: ['Retrofit vs OkHttp', 'OAuth Token Refresh', 'Payment Idempotency', 'WebSockets'],
    accentLabel: 'Group 07 · High',
  },
  {
    slug: 'background-workmanager',
    groupNumber: 8,
    groupCode: 'GROUP 08',
    contentDir: 'background-workmanager',
    guideRange: '8.1–8.4',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Background Processing & WorkManager',
    shortTitle: 'WorkManager',
    subtitle: 'Doze/App Standby, Foreground Services & Durable WorkManager Internals',
    description:
      'Master Android background limits, JobScheduler vs Foreground Services, CoroutineWorker, Work chaining/constraints, WorkManager vs Coroutines, and Q26.',
    badge: 'Group 08 · 8.1–8.4 · High',
    status: 'ready',
    category: 'jetpack-data',
    categoryLabel: 'Android & Jetpack',
    route: '/subjects/background-workmanager',
    startSlug: 'background-execution-doze-services-limits',
    startButtonLabel: 'Start Group 08: Background',
    highlights: ['Background Limits', 'WorkManager Internals', 'Chaining & Backoff', 'WorkManager vs Coroutines'],
    accentLabel: 'Group 08 · High',
  },
  {
    slug: 'jetpack-compose',
    groupNumber: 9,
    groupCode: 'GROUP 09',
    contentDir: 'modules',
    guideRange: '9.1–9.11',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Jetpack Compose',
    shortTitle: 'Jetpack Compose',
    subtitle: 'Declarative UI, State, Side Effects, Slot Table, Stability & Performance',
    description:
      'Master Compose fundamentals, Layouts/Lazy grids, State hoisting & derivedStateOf, Side Effects, Navigation, Animations, Slot Table internals, Performance, Testing, and Q38–Q45.',
    badge: 'Group 09 · 9.1–9.11 · Critical',
    status: 'ready',
    category: 'ui-architecture',
    categoryLabel: 'UI & Performance',
    route: '/subjects/jetpack-compose',
    startSlug: 'compose-basics',
    startButtonLabel: 'Start Group 09: Compose',
    highlights: ['Recomposition & Phases', 'State & derivedStateOf', 'Side Effects', 'Stability & Profiling'],
    accentLabel: 'Group 09 · Critical',
  },
  {
    slug: 'security-apk',
    groupNumber: 10,
    groupCode: 'GROUP 10',
    contentDir: 'security-apk',
    guideRange: '10.1–10.5',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Android Security & APK Optimization',
    shortTitle: 'Security & APK',
    subtitle: 'Keystore, SSL Pinning, OWASP Mobile, ProGuard/R8, NDK & AAB Shrinking',
    description:
      'Protect user data and slim release binaries: Sandbox, Keystore encryption, SSL pinning, OWASP Top 10, R8 shrinking/obfuscation, JNI/NDK, AAB ABI splits, and Q55–Q56.',
    badge: 'Group 10 · 10.1–10.5 · High',
    status: 'ready',
    category: 'networking',
    categoryLabel: 'Security & Quality',
    route: '/subjects/security-apk',
    startSlug: 'security-keystore-tink-ssl-owasp',
    startButtonLabel: 'Start Group 10: Security',
    highlights: ['Keystore & SSL Pinning', 'ProGuard & R8', 'NDK & JNI', 'APK / AAB Size'],
    accentLabel: 'Group 10 · High',
  },
  {
    slug: 'memory-leaks',
    groupNumber: 11,
    groupCode: 'GROUP 11',
    contentDir: 'memory-leaks',
    guideRange: '11.1–11.5',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Memory Management & Leak Detection',
    shortTitle: 'Memory & Leaks',
    subtitle: 'ART GC, References, Leak Scenarios, LeakCanary, MAT & Bitmap Tuning',
    description:
      'Understand Heap/Stack, ART GC roots, Strong/Weak/Soft/Phantom references, Leak vs OOM, Activity/Handler/Scope leaks, LeakCanary/HPROF investigation, and Q29, Q53–Q54.',
    badge: 'Group 11 · 11.1–11.5 · Critical',
    status: 'ready',
    category: 'ui-architecture',
    categoryLabel: 'UI & Performance',
    route: '/subjects/memory-leaks',
    startSlug: 'mem-heap-gc-references',
    startButtonLabel: 'Start Group 11: Memory',
    highlights: ['ART Garbage Collection', 'Leaks vs OOM', 'LeakCanary & HPROF', 'Bitmap Optimization'],
    accentLabel: 'Group 11 · Critical',
  },
  {
    slug: 'testing-quality',
    groupNumber: 12,
    groupCode: 'GROUP 12',
    contentDir: 'testing-quality',
    guideRange: '12.1–12.6',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Testing & Code Quality',
    shortTitle: 'Testing & Quality',
    subtitle: 'Test Pyramid, MockK/Fakes, Coroutines & Flow Testing, UI Tests & Lint',
    description:
      'Build reliable Android test suites: Test Pyramid, Fakes vs Mocks, runTest/StandardTestDispatcher/Turbine for ViewModel & StateFlow, Compose/Room/Retrofit tests, Lint/Detekt, and Q57–Q59.',
    badge: 'Group 12 · 12.1–12.6 · High',
    status: 'ready',
    category: 'networking',
    categoryLabel: 'Security & Quality',
    route: '/subjects/testing-quality',
    startSlug: 'testing-fundamentals-pyramid-tdd',
    startButtonLabel: 'Start Group 12: Testing',
    highlights: ['Testing Pyramid', 'Fakes vs Mocks', 'ViewModel & Turbine', 'Lint & Detekt'],
    accentLabel: 'Group 12 · High',
  },
  {
    slug: 'machine-coding',
    groupNumber: 13,
    groupCode: 'GROUP 13',
    contentDir: 'machine-coding',
    guideRange: '13.1–13.4',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Machine Coding & Hands-On Projects',
    shortTitle: 'Machine Coding',
    subtitle: 'Structured 60-Min Solutions, Race-Free Search, Cart, Offline Cache & LRU',
    description:
      'Practice real 30/60/90-min Android machine coding rounds: MC-1..5 (Product Listing spec, Shopping Cart, Offline Cache, Task Manager, Live Chat), Payment Manager, LRU Cache, and Q65, Q85–Q89.',
    badge: 'Group 13 · 13.1–13.4 · High',
    status: 'ready',
    category: 'system-career',
    categoryLabel: 'Design, Coding & Career',
    route: '/subjects/machine-coding',
    startSlug: 'mc-approach-structure',
    startButtonLabel: 'Start Group 13: Machine Coding',
    highlights: ['MC-1..5 Walkthroughs', 'Search Race Protection', 'Extensible Payment SDK', 'LRU Cache & Product Listing'],
    accentLabel: 'Group 13 · High',
  },
  {
    slug: 'system-design',
    groupNumber: 14,
    groupCode: 'GROUP 14',
    contentDir: 'system-design',
    guideRange: '14.1–14.13',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Android System Design',
    shortTitle: 'System Design',
    subtitle: 'Image Loader, File Downloader, Checkout SDK, Analytics, WhatsApp & Caching',
    description:
      'Master Senior/Lead HLD & LLD mobile system design: Image Loading Library (Q60), Durable File Downloader (Q61), Checkout Module (Q62), Analytics SDK (Q64), WhatsApp, Instagram Stories, Networking/Cache/Deep Links.',
    badge: 'Group 14 · 14.1–14.13 · High',
    status: 'ready',
    category: 'system-career',
    categoryLabel: 'Design, Coding & Career',
    route: '/subjects/system-design',
    startSlug: 'sd-fundamentals-hld-lld',
    startButtonLabel: 'Start Group 14: System Design',
    highlights: ['Image Loader (Q60)', 'File Downloader (Q61)', 'Checkout SDK (Q62)', 'Analytics SDK (Q64)'],
    accentLabel: 'Group 14 · High',
  },
  {
    slug: 'advanced-android',
    groupNumber: 15,
    groupCode: 'GROUP 15',
    contentDir: 'advanced-android',
    guideRange: '15.1–15.4',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Advanced Android Engineering',
    shortTitle: 'Advanced Android',
    subtitle: 'Server-Driven UI (SDUI), Native vs Cross-Platform, WebSockets & OSS SDKs',
    description:
      'Design versioned Server-Driven UI schemas (Q63), compare Native vs Flutter/React Native/KMP rendering engines, build resilient WebSocket clients, and publish binary-compatible Android libraries.',
    badge: 'Group 15 · 15.1–15.4 · High',
    status: 'ready',
    category: 'system-career',
    categoryLabel: 'Design, Coding & Career',
    route: '/subjects/advanced-android',
    startSlug: 'adv-server-driven-ui',
    startButtonLabel: 'Start Group 15: Advanced',
    highlights: ['Server-Driven UI (Q63)', 'Native vs Flutter/RN', 'WebSocket Sync', 'OSS & Maven Central'],
    accentLabel: 'Group 15 · High',
  },
  {
    slug: 'performance-optimization',
    groupNumber: 16,
    groupCode: 'GROUP 16',
    contentDir: 'performance-optimization',
    guideRange: '16.1–16.8',
    priority: 'critical',
    priorityLabel: 'Critical',
    title: 'Android Performance Optimization',
    shortTitle: 'Performance',
    subtitle: 'App Startup, Baseline Profiles, 120 FPS Rendering, ANRs, Battery & Perfetto',
    description:
      'Measure and optimize Cold/Warm/Hot startup (Q52), ART JIT/AOT, Choreographer frame budgets, Overdraw, Network/Battery drain, Perfetto, and Macrobenchmark.',
    badge: 'Group 16 · 16.1–16.8 · Critical',
    status: 'ready',
    category: 'ui-architecture',
    categoryLabel: 'UI & Performance',
    route: '/subjects/performance-optimization',
    startSlug: 'perf-app-startup-baseline-profiles',
    startButtonLabel: 'Start Group 16: Performance',
    highlights: ['App Startup (Q52)', 'ART JIT/AOT', '60/120 FPS & ANRs', 'Perfetto & Benchmarks'],
    accentLabel: 'Group 16 · Critical',
  },
  {
    slug: 'dsa-algorithms',
    groupNumber: 17,
    groupCode: 'GROUP 17',
    contentDir: 'dsa-algorithms',
    guideRange: '17.1–17.10',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Data Structures & Algorithms',
    shortTitle: 'DSA in Kotlin',
    subtitle: 'Complexity, Arrays/Strings, Linked Lists, Stacks, Hashing, Trees, Graphs & DP',
    description:
      'Master clean Kotlin DSA interviews: Q90–Q104 (Two Sum, Sliding Window, Kadane, Linked List cycle/reverse, BFS/DFS, DP vs Greedy), 12 extra must-practice problems, and the 7-step solving framework.',
    badge: 'Group 17 · 17.1–17.10 · High',
    status: 'ready',
    category: 'system-career',
    categoryLabel: 'Design, Coding & Career',
    route: '/subjects/dsa-algorithms',
    startSlug: 'dsa-complexity-arraylist-linkedlist',
    startButtonLabel: 'Start Group 17: DSA',
    highlights: ['Complexity & Arrays', 'Sliding Window & Stack', 'Trees, Graphs & Heap', 'DP, Greedy & 12 Extras'],
    accentLabel: 'Group 17 · 2–3 Wks Prep',
  },
  {
    slug: 'career-interview',
    groupNumber: 18,
    groupCode: 'GROUP 18',
    contentDir: 'career-interview',
    guideRange: '18.1–18.6',
    priority: 'high',
    priorityLabel: 'High',
    title: 'Career, Resume & Interview Prep',
    shortTitle: 'Career & Leadership',
    subtitle: 'Senior/Lead Stories, STAR Debugging, Refactor vs Rewrite, Code Review & Checklists',
    description:
      'Ace Senior/Lead rounds: Project deep-dive (Q66), STAR production debugging (Q67), Refactor vs Rewrite (Q68), Architecture disagreements (Q69), Code reviews (Q70), and the 30-item Revision Checklist.',
    badge: 'Group 18 · 18.1–18.6 · High',
    status: 'ready',
    category: 'system-career',
    categoryLabel: 'Design, Coding & Career',
    route: '/subjects/career-interview',
    startSlug: 'career-resume-portfolio-rounds',
    startButtonLabel: 'Start Group 18: Career',
    highlights: ['App Architecture Story', 'STAR Prod Debugging', 'Refactor vs Rewrite', '30-Item Checklist'],
    accentLabel: 'Group 18 · Leadership',
  },
  {
    slug: 'ai-for-android',
    groupNumber: 19,
    groupCode: 'GROUP 19',
    contentDir: 'ai-for-android',
    guideRange: '19.1–19.3',
    priority: 'modern',
    priorityLabel: 'Modern Essential',
    title: 'AI for Android Developers',
    shortTitle: 'AI for Android',
    subtitle: 'LLMs, RAG vs Fine-Tuning, SSE Streaming, Tool Calling, Evals & AI Agents',
    description:
      'Complete modern Android AI track covering Q71–Q84: LLM token mechanics, Prompting, RAG, Hallucinations, BFF architecture, SSE + Flow streaming, Tool calling, Evals, AI coding agents, and Security.',
    badge: 'Group 19 · 19.1–19.3 · Modern',
    status: 'ready',
    category: 'system-career',
    categoryLabel: 'Design, Coding & Career',
    route: '/subjects/ai-for-android',
    startSlug: 'ai-llms-prompting-rag',
    startButtonLabel: 'Start Group 19: AI',
    highlights: ['LLMs & RAG (Q71–Q76)', 'SSE & Tool Calling', 'AI Evals (Q80)', 'Agents & Security (Q81–Q84)'],
    accentLabel: 'Group 19 · 1–2 Days Prep',
  },
]

export const ACTIVE_SUBJECTS = SUBJECTS.filter((s) => s.status === 'ready')
export const COMING_SOON_SUBJECTS = SUBJECTS.filter((s) => s.status === 'coming-soon')

export const SUBJECT_CONTENT_DIR: Record<ActiveSubjectSlug, string> = Object.fromEntries(
  SUBJECTS.map((s) => [s.slug, s.contentDir])
) as Record<ActiveSubjectSlug, string>

const CONTENT_DIR_TO_SUBJECT = new Map<string, ActiveSubjectSlug>(
  SUBJECTS.map((s) => [s.contentDir, s.slug])
)

export function getSubjectBySlug(slug?: string): SubjectInfo | undefined {
  if (!slug) return undefined
  return SUBJECTS.find((s) => s.slug === slug)
}

export function getSubjectByContentDir(dir?: string): ActiveSubjectSlug | undefined {
  if (!dir) return undefined
  return CONTENT_DIR_TO_SUBJECT.get(dir)
}

export function isActiveSubjectSlug(slug?: string): slug is ActiveSubjectSlug {
  if (!slug) return false
  return SUBJECTS.some((s) => s.slug === slug && s.status === 'ready')
}

export function getSavedActiveSubject(): ActiveSubjectSlug {
  try {
    const saved = localStorage.getItem(ACTIVE_SUBJECT_STORAGE_KEY)
    if (saved && isActiveSubjectSlug(saved)) {
      return saved
    }
  } catch {}
  return 'kotlin'
}

export function saveActiveSubject(subject: ActiveSubjectSlug): void {
  try {
    localStorage.setItem(ACTIVE_SUBJECT_STORAGE_KEY, subject)
  } catch {}
}
