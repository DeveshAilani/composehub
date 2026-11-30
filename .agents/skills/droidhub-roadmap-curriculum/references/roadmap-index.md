# Master Roadmap Index (`docs/topics.txt` + Missing Doc Extensions)

Use this index to align DroidHub subjects and module folders with the complete 18-group roadmap in `docs/topics.txt`, plus extensions required to map every question in `doc-1.docx`, `doc-2.docx`, and `doc-3.docx`.

## Roadmap Groups -> DroidHub Subject Status

| Group | Title (`docs/topics.txt`) | Current DroidHub Track (`src/utils/subjects.ts`) | Status & Audit Notes |
|---|---|---|---|
| **GROUP 01** | Kotlin Programming (`1.1–1.6`) | `kotlin` (`src/content/kotlin/`) | **Active (37 lessons / 14 modules)** — Review against `Q1–Q8`, simplify excessive bold, keep existing slugs intact. |
| **GROUP 02** | Multithreading, Coroutines & Flow (`2.1–2.6`) | `coroutines-internals` (`src/content/coroutines/`) | **Active (32 lessons / 15 modules)** — Review against `Q9–Q20`, `Q57`, check clean formatting & zero duplication. |
| **GROUP 03** | Dependency Injection – Dagger & Hilt (`3.1–3.5`) | `dagger` (`coming-soon`), `hilt` (`coming-soon`) | Needs full track build mapping `Q35` (`3.1–3.5`). |
| **GROUP 04** | Android Fundamentals & Internals (`4.1–4.7`) | `android-jetpack-components` (`coming-soon`) | Needs dedicated Android Fundamentals & Components track mapping `Q21–Q30`, `Q53` (Binder, Looper/Handler, Activity/Fragment/Service, App Startup). |
| **GROUP 05** | Android Architecture & Design Patterns (`5.1–5.9`) | `mvvm-architecture`, `mvvm-clean-architecture`, `viewmodel-internals`, `build-your-own-livedata` | **Critical:** Maps **`doc-3.docx` (`Q105–Q127`)** + **`Q31–Q34`, `Q36–Q37`**. Add missing `5.2 Design Patterns` subtopics (`Factory Method`, `State`, `Chain of Responsibility`). |
| **GROUP 06** | Database & Offline-First Architecture (`6.1–6.7`) | `room-database` (`coming-soon`) | Maps `Q47`, `Q48`, `Q51` (offline-first, caching, idempotent payments/Room transactions). |
| **GROUP 07** | Networking & API Integration (`7.1–7.7`) | `networking-multipart-oauth`, `retrofit-okhttp-internals` | Maps `Q46`, `Q49` (Retrofit vs OkHttp, OAuth 2.0 + token refresh lock). |
| **GROUP 08** | Background Processing & WorkManager (`8.1–8.4`) | Covered under Android / WorkManager track | Maps `Q26`, `Q61` (WorkManager internals vs Coroutines, surviving process death). |
| **GROUP 09** | Jetpack Compose (`9.1–9.11`) | `jetpack-compose` (`src/content/modules/`) | **Active (36 lessons / 18 modules)** — Audit & enrich Interview Q&A sections for `Q38–Q45` and simplify excessive bold without breaking existing Compose slugs. |
| **GROUP 10** | Android Security & APK Optimization (`10.1–10.5`) | New track needed (`android-security-apk`) | Maps `Q55`, `Q56` (ProGuard/R8, NDK/JNI, Keystore, SSL pinning, Play Integrity, APK/AAB shrinking). |
| **GROUP 11** | Memory Management & Leak Detection (`11.1–11.5`) | New track needed (`memory-leaks-gc`) | Maps `Q29`, `Q53`, `Q54` (Heap vs Native, ART GC, LeakCanary, HPROF dominators, OOM vs Leak). |
| **GROUP 12** | Testing & Code Quality (`12.1–12.6`) | Covered partially in Kotlin (`kotlin-unit-testing-mockk`), Coroutines (`coroutines-testing-*`), Compose (`testing-accessibility`) | Expand/consolidate `Q57–Q59` + Testing Pyramid & Testability architecture (`12.1–12.6`). |
| **GROUP 13** | Machine Coding & Hands-On Projects (`13.1–13.4`) | New track needed (`android-machine-coding`) | Maps `Q65`, `Q85–Q89`, Group 12A (`#1–#5`), Group 12C (Product Listing practice spec). |
| **GROUP 14** | Android System Design (`14.1–14.13`) | New track needed (`android-system-design`) | Maps `Q60–Q64` (Image loader, File downloader, Checkout SDK, Dynamic UI, Analytics SDK, WhatsApp, Stories, Nearby). |
| **GROUP 15** | Advanced Android Engineering (`15.1–15.4` + **`15.5 AI for Android`**) | New track needed (`advanced-android-engineering`) | **Add missing Group 11 (`Q71–Q84`) as Section `15.5 AI & LLM Integration for Android` (or `GROUP 19: AI for Android Developers`)!** Also includes SDUI `Q63`, WebSockets, OSS libs. |
| **GROUP 16** | Android Performance Optimization (`16.1–16.8`) | Covered partially + new track (`android-performance`) | Maps `Q52`, `Q27`, `Q54`, `Q45` (Cold/Warm/Hot startup, Baseline Profiles, Perfetto, ANRs). |
| **GROUP 17** | Data Structures & Algorithms (`17.1–17.10`) | New track needed (`dsa-for-android`) | Maps `Q90–Q104` + Group 13C (`11` extra must-practice patterns) + Group 13D (senior interview flow). |
| **GROUP 18** | Career, Resume & Interview Preparation (`18.1–18.6`) | New track needed (`senior-career-leadership`) | Maps `Q66–Q70` (App architecture walkthrough, hard prod incident, refactor vs rewrite, disagreements, code reviews). |

## Missing Subtopics Required by Question Sources (Create Cleanly Using `topics.txt` Format)

When executing this skill, create these explicitly identified missing topics/subtopics so zero `doc-1/2/3.docx` questions lack a home:

1. **Missing Section `15.5 / GROUP 19: AI for Android Developers`** (`doc-2.docx` Group 11, `Q71–Q84`):
   - `A. AI Fundamentals & LLMs`: LLMs, AI vs ML vs Deep Learning vs GenAI, Prompt Engineering, RAG vs Fine-Tuning, Hallucination mitigation (`Q71–Q76`)
   - `B. AI Integration in Android`: On-device (Gemini Nano / AICore / MediaPipe / LiteRT) vs Cloud APIs, Streaming SSE/Flow responses, Function/Tool Calling, Evaluation (`Q77–Q80`)
   - `C. AI Coding Tools & Engineering Workflows`: AI coding assistants vs autonomous AI agents, production crash debugging workflows, IP/privacy/security guardrails (`Q81–Q84`)
2. **Missing Subtopics under `5.2 Design Patterns`** (`doc-3.docx` Group 15 & 16):
   - Add **`Simple Factory vs Factory Method vs Abstract Factory`** (`Q107–Q113`), **`State Pattern`** (`Q120`), **`Chain of Responsibility`** (`Q122`), and **Senior Design Pattern Scenarios & Refactoring `when` Chains** (`Q105–Q106`, `Q125–Q127`).
3. **Missing Explicit Bullet Under `6.5` / `13.2`**:
   - **Idempotency & Duplicate Payment Request Prevention** (`Q51`) paired with Payment Manager (`Q87`) & Scalable Checkout (`Q62`).
