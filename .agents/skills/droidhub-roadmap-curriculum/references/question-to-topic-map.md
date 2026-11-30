# Complete 1-to-1 Question Mapping (`doc-1/2/3.docx` → `topics.txt` & DroidHub)

Every numbered interview question **`Q1`–`Q127`** (plus Machine Coding Group 12A/12C and DSA Group 13C) is mapped **strictly once** below to its canonical `docs/topics.txt` Group/Subtopic and DroidHub target lesson so zero questions are skipped or duplicated.

- **`[EXISTING]`**: Mapped into an existing DroidHub lesson's `## Interview Q&A` (audit & enrich in plain English with Senior 5–10 YOE depth).
- **`[CREATE TOPIC/SUBTOPIC]`**: Subtopic or Group missing from `topics.txt` or not yet built in `src/content/` — create following `docs/topics.txt` structure and `references/formatting-and-pedagogy.md`.

---

## `doc-1.docx`: Groups 1–10 (`Q1–Q70`)

### Docx Group 1 — Kotlin (`Q1–Q8`) → `GROUP 01: KOTLIN PROGRAMMING`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q1` | Difference between `val`, `var`, and `const val` | `1.1 Kotlin Fundamentals` → Variables (`val`, `var`) | `[EXISTING]` `kotlin-basics-variables` |
| `Q2` | Difference between `==` and `===` | `1.1 Kotlin Fundamentals` → Operators & Equality | `[EXISTING]` `kotlin-basics-variables` |
| `Q3` | Explain `inline`, `noinline`, `crossinline`, and `reified` | `1.3 Functional Programming` / `1.4` / `1.5` | `[EXISTING]` `inline-noinline-crossinline` & `reified-type-parameters` |
| `Q4` | `sealed class` vs `enum class` vs regular `interface` | `1.2 Object-Oriented Programming` → Sealed & Enum | `[EXISTING]` `data-enum-sealed` |
| `Q5` | Explain scope functions: `let`, `run`, `with`, `apply`, `also` | `1.4 Advanced Kotlin` → Scope Functions | `[EXISTING]` `scope-functions` |
| `Q6` | Extension functions & overriding member functions | `1.3 Functional Programming` → Extension Functions | `[EXISTING]` `extension-functions-properties` |
| `Q7` | Difference between `lateinit` and `lazy` | `1.4 Advanced Kotlin` → Lazy & Lateinit | `[EXISTING]` `lateinit-vs-lazy` |
| `Q8` | What are Kotlin delegates? | `1.4 Advanced Kotlin` → Delegation & Delegated Properties | `[EXISTING]` `delegation-by` |

### Docx Group 2 — Coroutines & Flow (`Q9–Q20`) → `GROUP 02: MULTITHREADING, COROUTINES AND FLOW`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q9` | Difference between a thread and a coroutine | `2.2 Kotlin Coroutines Fundamentals` → Coroutines vs Threads | `[EXISTING]` `coroutines-threads-vs-coroutines` |
| `Q10` | Difference between `launch` and `async` | `2.2` → Launch vs Async | `[EXISTING]` `coroutines-builders-launch-async` |
| `Q11` | What is structured concurrency? | `2.2` / `2.3` → Structured Concurrency Internals | `[EXISTING]` `coroutines-structured-scopes` |
| `Q12` | Explain `suspend`, `withContext`, `launch`, and `runBlocking` | `2.2` → Suspend, Coroutine Builders & `withContext` | `[EXISTING]` `coroutines-builders-launch-async` |
| `Q13` | Difference between `coroutineScope` and `supervisorScope` | `2.2` → Structured Concurrency & `SupervisorScope` | `[EXISTING]` `coroutines-structured-scopes` |
| `Q14` | How does coroutine cancellation work? | `2.2` / `2.3` → Coroutine Cancellation & Internals | `[EXISTING]` `coroutines-cancellation-internals` |
| `Q15` | Difference between `StateFlow`, `SharedFlow`, and `Flow` | `2.4 Flow API` → Cold vs Hot / `StateFlow` / `SharedFlow` | `[EXISTING]` `coroutines-stateflow-sharedflow-channels` |
| `Q16` | Explain `flatMapConcat`, `flatMapMerge`, and `flatMapLatest` | `2.4 Flow API` → Flow Operators | `[EXISTING]` `coroutines-flow-operators-combining` |
| `Q17` | Difference between `collect` and `collectLatest` | `2.4 Flow API` → `collectLatest` & Backpressure | `[EXISTING]` `coroutines-flow-context-backpressure` |
| `Q18` | How do you handle errors in Kotlin Flow? | `2.4 Flow API` → `catch` and `retry` | `[EXISTING]` `coroutines-flow-operators-combining` |
| `Q19` | Difference between `flowOn`, `buffer`, and `conflate` | `2.4 Flow API` → Context & Backpressure | `[EXISTING]` `coroutines-flow-context-backpressure` |
| `Q20` | How do you combine multiple network requests? | `2.4` / `2.5` → `combine`/`zip`/`merge` & Parallel API Calls | `[EXISTING]` `coroutines-practical-api-concurrency` |

### Docx Group 3 — Android Internals & Component Lifecycles (`Q21–Q30`) → `GROUP 04`, `08`, `11`, `16`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q21` | Explain the Activity lifecycle | `GROUP 04 · 4.2` Android Application Components → Activity | `[CREATE TOPIC]` Android Fundamentals track (`android-activity-lifecycle`) |
| `Q22` | What happens during config changes and process death? | `GROUP 04 · 4.2` & `GROUP 09 · 9.3` | `[EXISTING]` `process-death-restoration` (Compose) + `[CREATE TOPIC]` Android Fundamentals (`android-config-process-death`) |
| `Q23` | Why use default Fragment constructor? | `GROUP 04 · 4.2` → Fragment | `[CREATE TOPIC]` Android Fundamentals (`android-fragments-internals`) |
| `Q24` | Difference between an Activity and a Fragment | `GROUP 04 · 4.2` → Activity & Fragment | `[CREATE TOPIC]` Android Fundamentals (`android-fragments-internals`) |
| `Q25` | What is a Service, and does it run on a background thread? | `GROUP 04 · 4.2` → Service (Started, Bound, Foreground) | `[CREATE TOPIC]` Android Fundamentals (`android-services-binder`) |
| `Q26` | Difference between `WorkManager` and a coroutine | `GROUP 08 · 8.1–8.2` → WorkManager | `[CREATE TOPIC]` WorkManager track (`workmanager-fundamentals-internals`) |
| `Q27` | What are ANRs, and how do you debug them? | `GROUP 04 · 4.3` & `GROUP 16 · 16.3` | `[CREATE TOPIC]` Android Internals (`android-looper-handler-anr`) + link `coroutines-android-anr-leak-prevention` |
| `Q28` | Explain `Handler`, `Looper`, and `MessageQueue` | `GROUP 04 · 4.3` → Looper, Handler, MessageQueue | `[CREATE TOPIC]` Android Internals (`android-looper-handler-anr`) |
| `Q29` | Android memory leaks vs `OutOfMemoryError` | `GROUP 11 · 11.1–11.2` → Memory Leaks & OOM | `[CREATE TOPIC]` Memory Management track (`memory-leaks-vs-oom`) |
| `Q30` | How does an Android app start? (`Zygote`, `ActivityThread`) | `GROUP 04 · 4.3` & `GROUP 16 · 16.1` | `[CREATE TOPIC]` Android Internals / Performance (`android-app-startup-zygote`) |

### Docx Group 4 — Architecture, SOLID & DI (`Q31–Q37`) → `GROUP 03` & `GROUP 05`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q31` | Explain MVVM. Why do we use it? | `GROUP 05 · 5.4` MVVM Architecture | `[CREATE TOPIC]` `mvvm-architecture` track (`mvvm-fundamentals-udf`) |
| `Q32` | Explain Clean Architecture and its dependency rule | `GROUP 05 · 5.5` Clean Architecture | `[CREATE TOPIC]` `mvvm-clean-architecture` track (`clean-arch-dependency-rule`) |
| `Q33` | MVVM vs MVP vs MVC vs MVI — what would you choose? | `GROUP 05 · 5.3` Android Architecture Patterns | `[CREATE TOPIC]` Architecture Patterns (`arch-mvc-mvp-mvvm-mvi`) |
| `Q34` | What is SOLID? Give an Android example | `GROUP 05 · 5.1` Software Design Principles | `[CREATE TOPIC]` Architecture track (`solid-principles-android`) |
| `Q35` | How does DI work? Dagger vs Hilt? | `GROUP 03 · 3.1–3.3` Dagger & Hilt | `[CREATE TOPIC]` `dagger` / `hilt` tracks (`di-dagger-vs-hilt`) |
| `Q36` | Why use multi-module architecture? | `GROUP 05 · 5.6` Multi-Module Architecture | `[CREATE TOPIC]` Architecture track (`multi-module-architecture`) |
| `Q37` | How do you handle UI state and one-time events? | `GROUP 05 · 5.4` & `GROUP 02 · 2.5` | `[CREATE TOPIC]` `mvvm-state-events` (complementing `coroutines-practical-search-pagination-mvi`) |

### Docx Group 5 — Jetpack Compose (`Q38–Q45`) → `GROUP 09: JETPACK COMPOSE`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q38` | Declarative UI vs XML Views | `9.1 Compose Fundamentals` | `[EXISTING]` `compose-basics` |
| `Q39` | What is recomposition? Is it expensive? | `9.1` & `9.7` Recomposition Internals | `[EXISTING]` `recomposition-skipping` |
| `Q40` | Explain `remember` vs `rememberSaveable` vs `ViewModel` | `9.3` & `9.1` | `[EXISTING]` `remember-saveable` (cross-check `remember-mutablestate`) |
| `Q41` | Explain state hoisting and unidirectional data flow | `9.1` & `9.3` | `[EXISTING]` `state-management` / `remember-mutablestate` |
| `Q42` | `LaunchedEffect` vs `DisposableEffect` vs `rememberCoroutineScope` | `9.4 Compose Side Effects` | `[EXISTING]` `launched-disposable-sideeffect` |
| `Q43` | Composition, Layout, and Drawing phases | `9.7 Compose Internals` → Composition Phases | `[EXISTING]` `layout-system` / `snapshot-applier-composer` |
| `Q44` | What is `derivedStateOf`? When should you use it? | `9.3` & `9.8` | `[EXISTING]` `remember-coroutine-updated` / `performance-optimization` |
| `Q45` | How do you optimize a slow Compose screen? | `9.8 Compose Performance Optimization` | `[EXISTING]` `performance-optimization` & `compiler-stability-skipping` |

### Docx Group 6 — Networking, Room, Offline-First & Caching (`Q46–Q51`) → `GROUP 06` & `GROUP 07`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q46` | Difference between Retrofit and OkHttp | `GROUP 07 · 7.2–7.3` Retrofit & OkHttp | `[CREATE TOPIC]` `retrofit-okhttp-internals` track |
| `Q47` | How do you design an offline-first application? | `GROUP 06 · 6.5` Offline-First Architecture | `[CREATE TOPIC]` `room-database` track (`offline-first-sync-ssot`) |
| `Q48` | How would you design caching? (Memory, Disk, HTTP) | `GROUP 06 · 6.5` & `GROUP 07 · 7.4` & `14.6` | `[CREATE TOPIC]` Networking/Room caching lesson (`caching-memory-disk-http`) |
| `Q49` | Authentication & OAuth token refresh (`Authenticator` lock) | `GROUP 07 · 7.4` → OAuth 2.0 & Token Refresh | `[CREATE TOPIC]` `networking-multipart-oauth` track |
| `Q50` | How would you implement pagination? (Paging 3 + cursor) | `GROUP 04 · 4.5` & `GROUP 02 · 2.5` | `[CREATE TOPIC]` Jetpack Paging 3 (`jetpack-paging3-internals`) + link `coroutines-practical-search-pagination-mvi` |
| `Q51` | How do you avoid duplicate payment requests? (Idempotency) | `[CREATE SUBTOPIC]` under `6.5` / `13.2` Idempotent Checkout | `[CREATE SUBTOPIC]` Networking/Checkout (`payment-idempotency-deduplication`) |

### Docx Group 7 — Performance, Memory, Startup & Security (`Q52–Q56`) → `GROUP 10`, `11`, `16`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q52` | How do you reduce Android app startup time? | `GROUP 16 · 16.1` App Startup Optimization | `[CREATE TOPIC]` Performance track (`app-startup-baseline-profiles`) |
| `Q53` | How does garbage collection work in Android (ART GC)? | `GROUP 11 · 11.1` & `GROUP 16 · 16.2` | `[CREATE TOPIC]` Memory track (`art-gc-memory-generations`) |
| `Q54` | How do you investigate excessive memory usage? | `GROUP 11 · 11.3` & `16.7` Profiling Tools | `[CREATE TOPIC]` Memory track (`memory-profiling-hprof-leakcanary`) |
| `Q55` | How do you reduce APK / AAB size? | `GROUP 10 · 10.2` & `10.4` ProGuard/R8 & AAB | `[CREATE TOPIC]` Security & APK track (`apk-aab-r8-optimization`) |
| `Q56` | What Android security practices do you follow? | `GROUP 10 · 10.1` Android Security Fundamentals | `[CREATE TOPIC]` Security track (`android-security-keystore-pinning`) |

### Docx Group 8 — Testing & Code Quality (`Q57–Q59`) → `GROUP 12`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q57` | Unit-test a ViewModel using Coroutines and Flow (`Turbine`) | `GROUP 12 · 12.3` Coroutine and Flow Testing | `[EXISTING]` `coroutines-testing-scheduler` & `coroutines-testing-backgroundscope` |
| `Q58` | What is your testing pyramid for Android? | `GROUP 12 · 12.1–12.4` Testing Fundamentals | `[CREATE TOPIC]` Testing track (`android-testing-pyramid-strategy`) |
| `Q59` | How do you make code testable? (DI, clocks, fakes) | `GROUP 12 · 12.2` & `12.5` Code Quality | `[CREATE TOPIC]` Testing track (`writing-testable-android-code`) |

### Docx Group 9 — System Design & Machine Coding (`Q60–Q65`) → `GROUP 13`, `14`, `15`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q60` | Design an image-loading library for Android | `GROUP 14 · 14.3` Image Loading Library Design | `[CREATE TOPIC]` System Design track (`sysdesign-image-loader`) |
| `Q61` | Design a file downloader that survives process death | `GROUP 14 · 14.4` File Downloader Library Design | `[CREATE TOPIC]` System Design track (`sysdesign-file-downloader`) |
| `Q62` | Design a scalable checkout/payment module | `GROUP 14 · 14.12` / `GROUP 05 · 5.8` Checkout Design | `[CREATE SUBTOPIC]` System Design track (`sysdesign-checkout-payment`) |
| `Q63` | Design a dynamic UI driven by the server (SDUI) | `GROUP 15 · 15.1` Dynamic UI & Server-Driven UI | `[CREATE TOPIC]` Advanced Android (`advanced-server-driven-ui`) |
| `Q64` | Design an analytics SDK | `GROUP 14 · 14.10` Analytics Library Design | `[CREATE TOPIC]` System Design track (`sysdesign-analytics-sdk`) |
| `Q65` | How do you approach an Android machine-coding round? | `GROUP 13 · 13.1` Machine Coding Fundamentals | `[CREATE TOPIC]` Machine Coding track (`machine-coding-framework`) |

### Docx Group 10 — Leadership & Production Debugging (`Q66–Q70`) → `GROUP 18`
| Q# | Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q66` | Describe the architecture of your current application | `GROUP 18 · 18.3–18.4` Project Deep Dive | `[CREATE TOPIC]` Senior Career track (`senior-project-architecture-story`) |
| `Q67` | Difficult production issue you solved (Crash / ANR / Leak) | `GROUP 18 · 18.4` Production Bug Debugging | `[CREATE TOPIC]` Senior Career track (`senior-production-debugging`) |
| `Q68` | Decide whether to refactor or rewrite a legacy module | `GROUP 18 · 18.4` Refactor vs Technical Debt | `[CREATE TOPIC]` Senior Career track (`senior-refactor-vs-rewrite`) |
| `Q69` | Handle disagreements about architecture | `GROUP 18 · 18.5` Technical Leadership & Conflict | `[CREATE TOPIC]` Senior Career track (`senior-architecture-alignment`) |
| `Q70` | How do you review code as a senior engineer? | `GROUP 18 · 18.4–18.5` Code Review & Quality | `[CREATE TOPIC]` Senior Career track (`senior-code-review-checklist`) |

---

## `doc-2.docx`: Groups 11–13 (`Q71–Q104` + Machine Coding + Extra DSA)

### Docx Group 11 — AI for Android Developers (`Q71–Q84`) → `[CREATE GROUP / SECTION 15.5: AI FOR ANDROID]`
*(Note: Entire topic missing from `docs/topics.txt` — create cleanly under `GROUP 15 · 15.5` or dedicated `GROUP 19: AI FOR ANDROID DEVELOPERS`!)*

| Q# | Question | Subtopic Structure to Create | Target Lesson |
|---|---|---|---|
| `Q71` | What is an LLM, and how does it work? | `A. AI Fundamentals & LLMs` | `[CREATE TOPIC]` `ai-llm-fundamentals` |
| `Q72` | AI vs ML vs Deep Learning vs Generative AI | `A. AI Fundamentals & LLMs` | `[CREATE TOPIC]` `ai-llm-fundamentals` |
| `Q73` | What is a prompt, and how do you write a good one? | `A. AI Fundamentals & LLMs` | `[CREATE TOPIC]` `ai-prompt-engineering` |
| `Q74` | What is RAG, and when would you use it? | `A. AI Fundamentals & LLMs` | `[CREATE TOPIC]` `ai-rag-and-grounding` |
| `Q75` | Difference between RAG and fine-tuning | `A. AI Fundamentals & LLMs` | `[CREATE TOPIC]` `ai-rag-and-grounding` |
| `Q76` | What are hallucinations, and how do you reduce them? | `A. AI Fundamentals & LLMs` | `[CREATE TOPIC]` `ai-rag-and-grounding` |
| `Q77` | Integrate an LLM into an Android app (on-device vs cloud) | `B. AI Integration in Android` | `[CREATE TOPIC]` `ai-android-integration` |
| `Q78` | Implement streaming AI responses (`SSE` + `Flow`) | `B. AI Integration in Android` | `[CREATE TOPIC]` `ai-android-integration` |
| `Q79` | What is function/tool calling in LLMs? | `B. AI Integration in Android` | `[CREATE TOPIC]` `ai-tool-calling-evals` |
| `Q80` | How do you evaluate an AI feature before release? | `B. AI Integration in Android` | `[CREATE TOPIC]` `ai-tool-calling-evals` |
| `Q81` | Using AI coding assistants in Android development | `C. AI Coding Workflows & Agents` | `[CREATE TOPIC]` `ai-coding-assistants-agents` |
| `Q82` | Using an AI agent to debug a production crash | `C. AI Coding Workflows & Agents` | `[CREATE TOPIC]` `ai-coding-assistants-agents` |
| `Q83` | Difference between AI assistant and AI agent | `C. AI Coding Workflows & Agents` | `[CREATE TOPIC]` `ai-coding-assistants-agents` |
| `Q84` | Protecting company code and data with AI tools | `C. AI Coding Workflows & Agents` | `[CREATE TOPIC]` `ai-privacy-security-guardrails` |

### Docx Group 12 — Android Machine Coding (`Q85–Q89` + Practice Set) → `GROUP 13`
| ID | Problem / Question | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q85` | How do you structure a machine-coding solution? | `13.1` → Structure & Trade-Offs | `[CREATE TOPIC]` `mc-approach-architecture` |
| `Q86` | Prevent race conditions in a search screen | `13.2` → Search Screen | `[CREATE TOPIC]` `mc-product-listing-search` (also linked from `coroutines-practical-search-pagination-mvi`) |
| `Q87` | Design an extensible payment manager | `13.3` → Extensible Modules | `[CREATE TOPIC]` `mc-shopping-cart-checkout` |
| `Q88` | How do you implement an LRU cache? | `14.6` / `13.2` → Caching / LRU | `[EXISTING]` `kotlin-coding-problems-senior` + `[CREATE TOPIC]` `mc-lru-rate-limiter` |
| `Q89` | Handle failures in machine-coding solutions | `13.4` → Error & Edge Cases | `[CREATE TOPIC]` `mc-error-resilience-testing` |
| `MC-1` | Product listing with search, sorting & pagination + `12C` spec | `13.2` → Shopping / Product Listing | `[CREATE TOPIC]` `mc-product-listing-search` |
| `MC-2` | Shopping cart & checkout with coupons and duplicate guard | `13.2` → Checkout Flow | `[CREATE TOPIC]` `mc-shopping-cart-checkout` |
| `MC-3` | API-driven screen with offline caching (`Retrofit` + `Room`) | `13.2` → Caching Screen | `[CREATE TOPIC]` `mc-offline-cache-screen` |
| `MC-4` | Task manager CRUD + persistence (`Room` + tests) | `13.2` → Notes/Task App | `[CREATE TOPIC]` `mc-task-manager-crud` |
| `MC-5` | Chat or live stream screen with WebSockets & reconnect | `13.2` → Chat / Streaming App | `[CREATE TOPIC]` `mc-realtime-chat-stream` |

### Docx Group 13 — DSA for Senior Android (`Q90–Q104` + Extra Table) → `GROUP 17`
| ID | Question / Pattern | `docs/topics.txt` Location | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q90` | Time and space complexity analysis | `17.1 DSA Fundamentals` | `[CREATE TOPIC]` `dsa-complexity-analysis` |
| `Q91` | `ArrayList` vs `LinkedList` complexity difference | `17.1` & `17.3` | `[CREATE TOPIC]` `dsa-arrays-vs-linkedlists` |
| `Q92` | Two Sum (HashMap pattern) | `17.2` / `17.5 Hashing` | `[CREATE TOPIC]` `dsa-hashing-two-sum` |
| `Q93` | First non-repeating character in a string | `17.2` / `17.5` | `[CREATE TOPIC]` `dsa-strings-frequency` |
| `Q94` | Valid parentheses (Stack pattern) | `17.4 Stack and Queue` | `[CREATE TOPIC]` `dsa-stack-valid-parentheses` |
| `Q95` | Binary search in sorted array | `17.9 Algorithms` → Binary Search | `[CREATE TOPIC]` `dsa-binary-search-patterns` |
| `Q96` | Maximum sum contiguous subarray (Kadane's algorithm) | `17.2 Arrays and Strings` | `[CREATE TOPIC]` `dsa-sliding-window-kadane` |
| `Q97` | Longest substring without repeating characters | `17.2` → Sliding Window | `[CREATE TOPIC]` `dsa-sliding-window-kadane` |
| `Q98` | Merge overlapping intervals | `17.9 Algorithms` → Intervals | `[CREATE TOPIC]` `dsa-intervals-merging` |
| `Q99` | Reverse a linked list | `17.3 Linked Lists` | `[CREATE TOPIC]` `dsa-linked-list-patterns` |
| `Q100` | Detect a cycle in a linked list (Floyd's fast/slow) | `17.3 Linked Lists` | `[CREATE TOPIC]` `dsa-linked-list-patterns` |
| `Q101` | Maximum depth of a binary tree | `17.6 Trees` | `[CREATE TOPIC]` `dsa-binary-trees-traversal` |
| `Q102` | Explain BFS vs DFS | `17.6` & `17.8 Graphs` | `[CREATE TOPIC]` `dsa-graphs-bfs-dfs` |
| `Q103` | What is dynamic programming? | `17.9 Algorithms` → DP | `[CREATE TOPIC]` `dsa-dp-and-greedy` |
| `Q104` | Greedy vs dynamic programming | `17.9 Algorithms` → Greedy vs DP | `[CREATE TOPIC]` `dsa-dp-and-greedy` |
| `DSA-C1..11` | Extra 11 must-practice problems (Group Anagrams, Container With Most Water, Min Window Substring, Search Rotated Array, Daily Temperatures, Middle Linked List, LCA Tree, Number of Islands, Kth Largest Heap, Coin Change, Combination Sum) | `17.2`–`17.9` Matching Pattern Modules | Add cleanly into matching pattern lessons (`17.2–17.9`) and `17.10` DSA Interview Prep |

---

## `doc-3.docx`: Groups 14–17 (`Q105–Q127`) → `GROUP 05 · 5.2 Design Patterns`

*(Create missing subtopics `Factory Method`, `State Pattern`, `Chain of Responsibility`, and `Refactoring Factory/When Chains` cleanly under `5.2 Design Patterns`!)*

| Q# | Question | `docs/topics.txt` Location (`5.2 Design Patterns`) | DroidHub Target Lesson / Status |
|---|---|---|---|
| `Q105` | What are design patterns, and why do we use them? | `5.2` Fundamentals | `[CREATE TOPIC]` `patterns-fundamentals-categories` |
| `Q106` | Explain the three categories (Creational, Structural, Behavioral) | `5.2` Categories Table | `[CREATE TOPIC]` `patterns-fundamentals-categories` |
| `Q107` | What is the Factory Pattern? | `5.2` → Factory | `[CREATE TOPIC]` `patterns-factory-deep-dive` |
| `Q108` | Implement a Simple Factory in Kotlin | `5.2` → `[CREATE SUBTOPIC]` Simple Factory | `[CREATE TOPIC]` `patterns-factory-deep-dive` |
| `Q109` | Simple Factory vs Factory Method vs Abstract Factory | `5.2` → Factory & Abstract Factory | `[CREATE TOPIC]` `patterns-factory-deep-dive` |
| `Q110` | What is Factory Method? | `5.2` → `[CREATE SUBTOPIC]` Factory Method | `[CREATE TOPIC]` `patterns-factory-deep-dive` |
| `Q111` | What is Abstract Factory? | `5.2` → Abstract Factory | `[CREATE TOPIC]` `patterns-factory-deep-dive` |
| `Q112` | Factory Pattern vs Dependency Injection | `5.2` → Factory & DI (`3.1`) | `[CREATE TOPIC]` `patterns-factory-deep-dive` |
| `Q113` | Improve Simple Factory to follow Open/Closed Principle | `5.2` + `5.1 SOLID` | `[CREATE TOPIC]` `patterns-factory-deep-dive` |
| `Q114` | Explain Singleton Pattern | `5.2` → Singleton | `[CREATE TOPIC]` `patterns-creational-singleton-builder` |
| `Q115` | Explain Builder Pattern (and Kotlin default args) | `5.2` → Builder | `[CREATE TOPIC]` `patterns-creational-singleton-builder` |
| `Q116` | Explain Strategy Pattern | `5.2` → Strategy | `[CREATE TOPIC]` `patterns-behavioral-strategy-state-command` |
| `Q117` | Explain Observer Pattern (vs Flow/StateFlow) | `5.2` → Observer | `[CREATE TOPIC]` `patterns-behavioral-observer-chain` |
| `Q118` | Explain Adapter Pattern (RecyclerView / SDK Adapter) | `5.2` → Adapter | `[CREATE TOPIC]` `patterns-structural-adapter-decorator-facade` |
| `Q119` | Explain Decorator Pattern (OkHttp / Stream wrapping) | `5.2` → Decorator | `[CREATE TOPIC]` `patterns-structural-adapter-decorator-facade` |
| `Q120` | Explain State Pattern | `5.2` → `[CREATE SUBTOPIC]` State | `[CREATE TOPIC]` `patterns-behavioral-strategy-state-command` |
| `Q121` | Explain Command Pattern | `5.2` → Command | `[CREATE TOPIC]` `patterns-behavioral-strategy-state-command` |
| `Q122` | Explain Chain of Responsibility (OkHttp Interceptors) | `5.2` → `[CREATE SUBTOPIC]` Chain of Responsibility | `[CREATE TOPIC]` `patterns-behavioral-observer-chain` |
| `Q123` | Explain Facade Pattern | `5.2` → Facade | `[CREATE TOPIC]` `patterns-structural-adapter-decorator-facade` |
| `Q124` | Explain Repository Pattern | `5.2` / `5.4` → Repository | `[CREATE TOPIC]` `patterns-repository-proxy` |
| `Q125` | Which design patterns in a real Android shopping app? | `5.9` Architecture Interview Prep | `[CREATE TOPIC]` `patterns-senior-scenarios` |
| `Q126` | Common mistakes when applying design patterns | `5.9` Architecture Interview Prep | `[CREATE TOPIC]` `patterns-senior-scenarios` |
| `Q127` | Refactor a large `when` statement creating multiple payment SDKs | `5.9` Architecture Interview Prep | `[CREATE TOPIC]` `patterns-senior-scenarios` |
