# Project Task Memory

Use this file to persist context across tasks. Always read this before making upcoming changes, and append/update an entry after every task.

---

## 2026-11-27 — Establish Project Rules & Persistent Task Memory
- **Goal**: Persist user workflow preferences across all upcoming prompts.
- **Rules Created** in [`GEMINI.md`](../../GEMINI.md):
  1. Always read `.agents/memory/MEMORY.md` before upcoming changes and record a memory entry for every task.
  2. Do not build the project (`npm run build`, `vite build`, `tsc -b`, etc.) until explicitly asked.
  3. Do not push code (`git push`, deploy, etc.) until explicitly asked.
- **Files Created**:
  - `GEMINI.md`
  - `.agents/memory/MEMORY.md`
- **Notes**: Workspace already had uncommitted modifications across `src/components/*`, `src/content/modules/*`, `src/hooks/useSearch.ts`, `src/pages/*`, and `src/utils/search.ts` prior to this task (untouched).

## 2026-11-27 — Add "Commit & Push" Rule
- **Goal**: Require creating a new commit (no amending) and pushing whenever the user asks to "commit & push".
- **Files Modified**:
  - `GEMINI.md` — Updated Section 3 to "Git Commit & Push Behavior", specifying never to push automatically and always to create a new commit and push when asked to "commit & push".
  - `.agents/memory/MEMORY.md` — Appended entry for this rule update.
- **Pending**: None.

## 2026-11-27 — Commit & Push Workspace Changes
- **Goal**: Stage all pending changes, create a new commit on `main`, and push to `origin/main`.
- **Included Changes**:
  - Updated search UX (`SearchModal`, `Sidebar`, `useSearch`, `search.ts`), home/topic pages (`HomePage`, `TopicPage`), tutorial components (`Callout`, `ComposeDiagram`, `PhoneMockup`), and 13 MDX module lessons.
  - Added project rules (`GEMINI.md`) and task memory (`.agents/memory/MEMORY.md`).
- **Pending**: None.

## 2026-11-27 — Build Project
- **Goal**: Run production build on explicit user request (`npm run build`).
- **Result**: `tsc -b && vite build` succeeded (2,227 modules transformed, built in 555ms).
- **Output**:
  - `dist/index.html` (0.83 kB)
  - `dist/assets/index-N0_RW7AA.css` (50.62 kB)
  - `dist/assets/index-D4jb2wXc.js` (975.62 kB; Vite chunk size warning > 500 kB)
- **Pending**: None.

## 2026-11-27 — Start Dev Server
- **Goal**: Start the local Vite development server (`npm run dev`).
- **Result**: Running in background at `http://localhost:5173/` (Vite v8.4.0, ready in 208 ms).
- **Pending**: None.

## 2026-11-27 — Implement Focus Mode on Topic Pages
- **Goal**: Add a distraction-free Focus Mode button alongside Listen, Save, and Complete, hiding left/right sidebars and providing a top-right close (`X`) button to exit.
- **Files Modified**:
  - `src/contexts/LayoutContext.tsx` — Added `focusMode`, `enterFocusMode`, `exitFocusMode`, `toggleFocusMode`, and `Escape` key support to exit focus mode.
  - `src/layouts/RootLayout.tsx` — Hid `Sidebar`, `MobileHeader`, and `BottomTabBar` when `focusMode` is active, removed left sidebar padding so content centers cleanly, and auto-exited focus mode when navigating off `/topics/*`.
  - `src/pages/TopicPage.tsx` — Added `Focus` button in the quick actions toolbar, hid `TableOfContents` in focus mode, centered the `<article>` column, and added a fixed top-right `X` button (`Exit focus mode`) when active.
- **Pending**: None.

## 2026-11-27 — Commit & Push Focus Mode
- **Goal**: Create a new commit with Focus Mode changes and push to `origin/main`.
- **Included Changes**:
  - `src/contexts/LayoutContext.tsx`, `src/layouts/RootLayout.tsx`, `src/pages/TopicPage.tsx`, `.agents/memory/MEMORY.md`.
- **Pending**: None.

## 2026-11-27 — Upgrade TTS to Natural Neural Voice (Kokoro-82M + Edge Neerja Auto-Detection)
- **Goal**: Replace robotic default browser `speechSynthesis` with a natural, expressive female teacher voice without API keys or paid limits.
- **Architecture**:
  - **Primary Neural Engine**: `kokoro-js` (`onnx-community/Kokoro-82M-v1.0-ONNX`, `q8` WASM in Web Worker, Apache 2.0) defaulting to `af_heart` ("Heart · Natural Female (Neural)"), with `af_bella` and `bf_emma`. Cached in browser Cache API + in-memory LRU blob URL cache + background next-chunk prefetching.
  - **Neerja Support**: Auto-detects genuine `Microsoft Neerja Online (Natural)` (`en-IN`) when exposed by the browser (e.g. Microsoft Edge), and uses ranked `en-IN` / natural female system voice as automatic fallback if Kokoro is unavailable.
  - **Narration Preprocessor**: `src/utils/ttsTextProcessor.ts` extracts headings, paragraphs, list items, and blockquotes; expands technical abbreviations (`UI`, `API`, `MVVM`, `e.g.`, etc.); splits camelCase Compose identifiers (`LazyColumn`, `rememberSaveable`); and segments long paragraphs with natural inter-chunk pauses.
- **Files Created / Modified**:
  - `package.json` / `package-lock.json` — Added `kokoro-js`.
  - `src/workers/ttsWorker.ts` — Web Worker running Kokoro-82M off the main thread.
  - `src/services/ttsService.ts` — Reusable TTS service, LRU audio cache, prefetching, and voice ranking.
  - `src/utils/ttsTextProcessor.ts` — Educational text normalizer and sentence chunker.
  - `src/hooks/useTTS.ts` — Updated React hook supporting Play, Pause, Resume, Stop, Skip, Speed, Voice selection, and fallback.
  - `src/pages/TopicPage.tsx` — Added Pause/Resume button, Voice selector, loading progress indicator, and full-article chunk narration.
- **Pending**: None.

## 2026-11-27 — Build & Run Project
- **Goal**: Run production build (`npm run build`) and verify dev server is running (`npm run dev`).
- **Build Result**: `tsc -b && vite build` succeeded (2,229 modules transformed, built in 848ms).
  - `dist/index.html` (0.83 kB)
  - `dist/assets/ttsWorker-DbFy1NU5.js` (2,216.60 kB)
  - `dist/assets/ort-wasm-simd-threaded.jsep-B0T3yYHD.wasm` (21,596.01 kB)
  - `dist/assets/index-YYWi-rBB.css` (51.14 kB)
  - `dist/assets/index-BdUhqld_.js` (987.62 kB)
- **Server**: Vite dev server (`npm run dev`) is running at `http://localhost:5173/`.
- **Pending**: None.

## 2026-11-27 — Speed Up Neural TTS Startup & Playback
- **Goal**: Eliminate or minimize `Loading Voice` and `Preparing Audio…` wait time when clicking Listen.
- **Changes**:
  - `src/services/ttsService.ts` — Added `warmUp()` to preload the Kokoro Web Worker model silently.
  - `src/hooks/useTTS.ts` — Added `warmUp(target)` to preload the model and pre-synthesize the first 2 chunks in the background; increased playback lookahead prefetching to 2 chunks ahead.
  - `src/utils/ttsTextProcessor.ts` — Reduced max chunk length for the first 2 chunks (`140` chars vs `240`) for faster initial synthesis.
  - `src/pages/TopicPage.tsx` — Triggered `warmUp(contentRef)` 600ms after lesson mount.
- **Pending**: None.

## 2026-11-27 — Build & Run Project (Post TTS Speedups)
- **Goal**: Run production build (`npm run build`) and confirm dev server is running (`npm run dev`).
- **Build Result**: `tsc -b && vite build` succeeded in 812ms (`2,229` modules transformed).
- **Server**: Vite dev server running at `http://localhost:5173/`.
- **Pending**: None.

## 2026-11-27 — Enhance Student Learning Narration & Indian English Voice Options
- **Goal**: Add best-match Indian English system voice detection and teacher-style learning narration enhancements.
- **Changes**:
  - `src/services/ttsService.ts` — Added `findIndianEnglishSystemVoice()` to surface any device/browser `en-IN` voice (`system:en-in`) alongside Edge's `Neerja`, and prioritized `Heart · Teacher Female (Neural)` and `Emma · Clear British Female (Neural)`.
  - `src/utils/ttsTextProcessor.ts` — Expanded `Q:` / `A:` prefixes into `"Question:"` / `"Answer:"` and dot-chains (`Modifier.padding` → `"Modifier dot padding"`) for clearer spoken explanations.
  - `src/hooks/useTTS.ts` — Added smooth auto-scrolling to keep the actively narrated paragraph centered in the viewport, plus `system:en-in` voice routing.
  - `src/pages/TopicPage.tsx` — Added `0.9x` calmer teacher speed option.
- **Pending**: None.

## 2026-11-27 — Commit & Push Neural TTS & Learning Narration
- **Goal**: Create a new commit with all neural TTS, pre-warming, and learning narration updates and push to `origin/main`.
- **Included Changes**:
  - `package.json`, `package-lock.json`, `src/workers/ttsWorker.ts`, `src/services/ttsService.ts`, `src/utils/ttsTextProcessor.ts`, `src/hooks/useTTS.ts`, `src/pages/TopicPage.tsx`, `.agents/memory/MEMORY.md`.
- **Pending**: None.

## 2026-11-27 — Seamless Rolling-Buffer TTS Streaming
- **Goal**: Make long-topic listening non-stop and flicker-free by keeping background synthesis ahead of playback.
- **Changes**:
  - `src/services/ttsService.ts` — Added `hasCached()` check and increased LRU audio cache capacity to `250` chunks.
  - `src/utils/ttsTextProcessor.ts` — Tuned chunk lengths (`120` chars for first 2 chunks, `165` chars thereafter) so each chunk synthesizes quickly while playing smoothly.
  - `src/hooks/useTTS.ts` — Skips `loading: true` UI flicker on cache hits, pre-warms the first `3` chunks on lesson load, and maintains a rolling **4-chunk lookahead prefetch buffer** during playback.
- **Pending**: None.

## 2026-11-27 — Update Build & Run Rule and Stop Old Dev Server
- **Goal**: Stop the running `npm run dev` background task (`task-66`) and update `GEMINI.md` so every code-change task ends with build & run.
- **Files Modified**:
  - `GEMINI.md` — Updated Section 2 to "Always Build & Run at the End".
- **Pending**: None.

## 2026-11-27 — Commit & Push Rolling-Buffer TTS & Updated Rules
- **Goal**: Create a new commit with rolling-buffer TTS streaming and updated `GEMINI.md` build-and-run rule, and push to `origin/main`.
- **Included Changes**:
  - `GEMINI.md`, `.agents/memory/MEMORY.md`, `src/hooks/useTTS.ts`, `src/services/ttsService.ts`, `src/utils/ttsTextProcessor.ts`.
- **Pending**: None.

## 2026-11-27 — Fix GitHub Actions `npm ci` CUDA 404 Error
- **Goal**: Fix `onnxruntime-node` postinstall 404 error (`onnxruntime-linux-x64-gpu-1.21.0.tgz`) during GitHub Pages CI `npm ci`.
- **Files Modified**:
  - `.github/workflows/deploy.yml` — Updated `npm ci` to `npm ci --onnxruntime-node-install-cuda=skip`.
- **Pending**: Commit & push when user requests.

## 2026-11-27 — Commit & Push CI Fix
- **Goal**: Commit `.github/workflows/deploy.yml` CUDA skip fix and push to `origin/main`.
- **Pending**: None.

## 2026-11-27 — Upgrade GitHub Actions Workflow to Node 24
- **Goal**: Fix Node.js 20 deprecation warnings in `.github/workflows/deploy.yml` (`build` and `deploy` jobs).
- **Files Modified**:
  - `.github/workflows/deploy.yml` — Upgraded `actions/checkout@v4` → `@v5`, `actions/setup-node@v4` (`node-version: 20`) → `@v5` (`node-version: 24`), `actions/upload-pages-artifact@v3` → `@v5`, and `actions/deploy-pages@v4` → `@v5`.
- **Pending**: Commit & push when user requests.

## 2026-11-27 — Production Priority-Queue Background TTS Scheduler
- **Goal**: Eliminate repeated `"Preparing Audio…"` interruptions by continuously pre-generating the entire topic in the background with priority scheduling.
- **Changes**:
  - `src/services/ttsService.ts` — Replaced parallel worker flooding with a single-flight **Priority Queue** (`highQueue` for active playback/skip requests vs `bgQueue` for full-topic background synthesis), automatic promotion of in-queue background jobs to high priority, and `enqueueTopicBackground()` / `clearBackgroundQueue()` scoped per topic/session.
  - `src/hooks/useTTS.ts` — Enqueues the entire topic in the background on lesson load (`warmUp`) and playback start, and debounces the `loading` indicator (`250ms`) to eliminate brief `"Preparing Audio…"` flashes between chunks.
- **Pending**: None.

## 2026-11-27 — Floating Movable Audio Guide Widget
- **Goal**: Convert the inline Audio Guide bar into a floating, draggable widget that can be moved anywhere on screen, minimized to a compact pill, and expanded back.
- **Files Created / Modified**:
  - `src/components/FloatingAudioPlayer.tsx` — Draggable floating widget using pointer events with viewport clamping, `localStorage` position persistence (`composehub:audio-widget-pos`), minimized pill state, expanded card state, and full playback/voice/speed controls.
  - `src/pages/TopicPage.tsx` — Replaced inline Audio Guide bar with `<FloatingAudioPlayer />`.
- **Pending**: None.

## 2026-11-27 — Capture Screenshots of Top 10 Tech Tutorial Website Templates
- **Goal**: Gather live screenshots of 10 top tech tutorial/documentation website templates without making any code changes.
- **Templates Captured**: Docusaurus, Astro Starlight, VitePress, Nextra, Fumadocs, Material for MkDocs, Mintlify, GitBook, CoderDocs, and Syntax (Tailwind UI).
- **Artifact**: `top_10_tech_tutorial_templates.md` in conversation artifacts.
- **Pending**: None.

## 2026-11-27 — Compact Resizable Bottom-Center Floating Audio Widget
- **Goal**: Make the floating Audio Guide widget smaller (`310px` default), horizontally resizable (`250px`–`560px`), and default to bottom-center.
- **Files Modified**:
  - `src/components/FloatingAudioPlayer.tsx` — Added right-edge resize handle (`composehub:audio-widget-width`), reduced widget sizing/padding, and set default position to bottom-center (`composehub:audio-widget-pos:v2`).
- **Pending**: None.

## 2026-11-27 — Set Floating Audio Widget Default Position to Bottom-Right
- **Goal**: Move the default position of `FloatingAudioPlayer` to bottom-right.
- **Files Modified**:
  - `src/components/FloatingAudioPlayer.tsx` — Updated `getInitialPosition` to bottom-right and bumped `POS_STORAGE_KEY` to `composehub:audio-widget-pos:v3`.
- **Pending**: None.

## 2026-11-27 — Word-by-Word Highlighting During Audio Narration
- **Goal**: Highlight each word in real time as the student listens to a topic.
- **Files Created / Modified**:
  - `src/utils/ttsWordHighlighter.ts` — Non-destructive DOM `Range` word collector, weighted cadence word picker, and `CSS.highlights` (`tts-word`) manager.
  - `src/index.css` — Added `::highlight(tts-word)` styling.
  - `src/utils/ttsTextProcessor.ts` — Added `partIndex` and `partCount` to `NarrationChunk` to map split sentences back to their exact element word slice.
  - `src/hooks/useTTS.ts` — Synced `requestAnimationFrame` word tracking with Kokoro `HTMLAudioElement` playback (`currentTime / duration`) and `speechSynthesis.onboundary`.
- **Pending**: None.

## 2026-11-27 — Persistent Cache API Audio Storage & Optimal Chunk Sizing
- **Goal**: Eliminate repeated `"Preparing Audio…"` pauses during long lessons by increasing playback-to-synthesis margin and persisting generated WAV blobs across reloads.
- **Changes**:
  - `src/utils/ttsTextProcessor.ts` — Kept chunk 0 short (`140` chars) for fast start and increased subsequent chunks to `320` chars (~18–22s of speech per chunk) so background synthesis stays well ahead of playback.
  - `src/services/ttsService.ts` — Added persistent `Cache` API storage (`composehub-tts-audio-v1`) with FNV-1a key hashing and single-flight `pumping` guard so generated audio is cached across page reloads.
  - `src/hooks/useTTS.ts` — Increased loading indicator debounce to `400ms` and fixed `startWordTracking` hook dependencies.
  - `src/pages/TopicPage.tsx` — Reduced initial background warm-up delay from `600ms` to `150ms`.
- **Pending**: None.

## 2026-11-27 — Commit & Push Floating Audio Widget, Word Highlighting, Background Scheduler & Node 24 CI
- **Goal**: Create a new commit with all recent improvements and push to `origin/main`.
- **Included Changes**:
  - `.github/workflows/deploy.yml`, `src/components/FloatingAudioPlayer.tsx`, `src/utils/ttsWordHighlighter.ts`, `src/services/ttsService.ts`, `src/utils/ttsTextProcessor.ts`, `src/hooks/useTTS.ts`, `src/pages/TopicPage.tsx`, `src/index.css`, `.agents/memory/MEMORY.md`.
- **Pending**: None.

## 2026-11-27 — Add 3rd Theme: Syntax (Tailwind UI)
- **Goal**: Keep both Dark and Light themes and add a 3rd theme inspired by Syntax (Tailwind UI) without modifying any lesson content.
- **Files Modified**:
  - `src/contexts/ThemeContext.tsx` — Added `'syntax'` to `Theme`, `setTheme`, and 3-way `toggle()` cycling (`dark` → `light` → `syntax`).
  - `src/index.css` — Added `.syntax` CSS variables (`#0f172a` Slate 900 background, `#1e293b` elevated surfaces, `#38bdf8` Sky 400 accent, `#818cf8` Indigo 400 secondary, `#0b1120` sidebar) and included `.syntax` in `@custom-variant dark`.
  - `src/components/MobileHeader.tsx` — Replaced the 2-state toggle with a compact 3-theme selector (`Light` / `Dark` / `Syntax`).
- **Pending**: None.

## 2026-11-27 — Fix Overlapping Inline Code Backgrounds on Wrapped Lines
- **Goal**: Fix vertical overlap of inline `<code>` badge backgrounds/borders when wrapping across lines in headings and prose.
- **Files Modified**:
  - `src/index.css` — Increased heading `line-height` (`1.35`–`1.48`), tightened inline `:not(pre) > code` vertical padding (`0.08em 0.36em`, `0.04em 0.3em` inside headings), and added `box-decoration-break: clone`.
- **Pending**: None.

## 2026-11-27 — Add 4th Theme: Warm (Eye-Friendly Light)
- **Goal**: Add an eye-friendly warm light theme (`warm`), bringing the total to 4 themes (`Light`, `Warm`, `Dark`, `Syntax`).
- **Files Modified**:
  - `src/contexts/ThemeContext.tsx` — Added `'warm'` to `Theme`, `THEME_ORDER`, and light `colorScheme` handling.
  - `src/index.css` — Added `.warm` CSS variables (`#f7f3eb` warm paper cream background, `#fdfaf4` ivory elevated surfaces, `#292524` warm charcoal text, `#0f766e` calm deep teal accent).
  - `src/components/MobileHeader.tsx` — Added **Warm** option with `Eye` icon to the theme selector.
- **Pending**: None.

## 2026-11-27 — Commit & Push Syntax + Warm Themes and Inline Code Overlap Fix
- **Goal**: Create a new commit with Syntax & Warm themes and inline code line-wrap fix, and push to `origin/main`.
- **Included Changes**:
  - `src/contexts/ThemeContext.tsx`, `src/index.css`, `src/components/MobileHeader.tsx`, `.agents/memory/MEMORY.md`.
- **Pending**: None.

## 2026-11-27 — Enforce Teacher Female Default Voice & App-Wide Kernel Pre-Warming
- **Goal**: Always default to `Heart · Teacher Female (Neural)` (`kokoro:af_heart`) and start model/audio preparation immediately in the background before the user clicks Listen.
- **Changes**:
  - `src/services/ttsService.ts` — Forced `getDefaultVoiceId()` to return `'kokoro:af_heart'`.
  - `src/hooks/useTTS.ts` — Removed `voiceschanged` override that switched away from `'kokoro:af_heart'`.
  - `src/layouts/RootLayout.tsx` — Added app-wide `ttsService.warmUp()` 800ms after mount so Kokoro loads while browsing any page.
  - `src/workers/ttsWorker.ts` — Added silent 1-word ONNX WASM kernel warmup during `init` so the first real sentence synthesizes without cold-start delay.
  - `src/utils/ttsTextProcessor.ts` — Tuned chunk 0 to `120` chars (instant start) and subsequent chunks to `420` chars (~25–30s of speech per chunk) for non-stop playback margin.
  - `src/pages/TopicPage.tsx` — Triggered `warmUp(contentRef)` immediately (`0ms` delay) when a lesson mounts.
- **Pending**: None.

## 2026-11-27 — Commit & Push Default Teacher Voice & App-Wide Pre-Warming
- **Goal**: Create a new commit with Teacher Female default voice and app-wide TTS kernel/topic pre-warming, and push to `origin/main`.
- **Included Changes**:
  - `src/services/ttsService.ts`, `src/hooks/useTTS.ts`, `src/layouts/RootLayout.tsx`, `src/workers/ttsWorker.ts`, `src/utils/ttsTextProcessor.ts`, `src/pages/TopicPage.tsx`, `.agents/memory/MEMORY.md`.
- **Pending**: None.

## 2026-11-27 — Design Review & Visual Audit (No Code Changes)
- **Goal**: Audit layout, themes, components, responsiveness, and accessibility across desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`), and list all issues.
- **Key Findings**:
  - Header overlap at `390px` & `768px` (`MobileHeader.tsx` `min-w-0` left brand + `w-full` search + 4-button theme switcher).
  - `CodeBlock.tsx` (`prismTheme`) uses light `themes.github` on dark `#0a101f` background in `syntax` theme.
  - `getDifficultyColor('beginner')` produces invalid `var(--color-accent)1f` background CSS in `HomePage`, `TopicPage`, `BookmarksPage`.
  - `FloatingAudioPlayer` overlaps bottom-right Back-to-Top button; voice select truncates; minimize shifts pill horizontally.
  - `Warm` Back-to-Top contrast (`#0f766e` / pale fill vs white arrow), `Syntax` Progress ring (`--color-border` blends into `#1e293b`), Dark/Syntax `⌘K` contrast, H1 inline code sizing, ToC scroll tracking at bottom, Sidebar active highlight sync, mobile touch targets (`30x22px`), and nested `<button>` inside `<Link>` in `BookmarksPage`.
- **Pending**: Awaiting user instruction on which issues to fix.

## 2026-11-28 — Commit & Push Memory Update
- **Goal**: Commit updated `.agents/memory/MEMORY.md` and push to `origin/main`.
- **Pending**: None.

## 2026-11-30 — Multi-Subject DroidHub Home Page & Complete Kotlin Curriculum
- **Goal**: Build a multi-subject home hub (**DroidHub**) featuring Kotlin, Jetpack Compose (100% untouched), and 13 upcoming Android/internals roadmap tracks, and create a complete, interview-focused Kotlin curriculum reusing the Jetpack Compose format and UX pattern.
- **Key Decisions**:
  - **Jetpack Compose Preserved**: Zero modifications to `src/content/modules/**/*.mdx` (18 modules, 36 lessons) or existing `/topics/:slug` URLs and `composehub:progress` / `composehub:bookmarks` `localStorage` keys.
  - **Multi-Subject Routing & Home Hub**:
    - `/` renders the new DroidHub Home Hub with active subject cards (`Kotlin`, `Jetpack Compose`) and 13 categorized `"Coming Soon"` roadmap cards (`Coroutines Internals`, `Flow API`, `ThreadPool & Concurrency`, `Dagger 2`, `Hilt`, `MVVM Architecture`, `MVVM Clean Architecture`, `Android Jetpack Components`, `How Does ViewModel Work Internally?`, `Build Your Own LiveData`, `Room & SQLite Internals`, `Networking: Multipart & OAuth 2.0`, `Retrofit & OkHttp Internals`).
    - `/subjects/:subjectSlug` (`SubjectCurriculumPage.tsx`, plus `/kotlin` and `/compose` redirects) reuses the original curriculum page layout (hero, difficulty filter, expand/collapse all, module accordions).
    - Desktop sidebar hides on `/` for a clean catalog layout and scopes to the active subject (`Kotlin` or `Compose`) with a top Subject Switcher on `/subjects/*`, `/topics/*`, `/bookmarks`, and `/progress`.
  - **Branding & Search**: Renamed branding from `ComposeHub` to `DroidHub`, upgraded search index (`droidhub:search-index:v3`) with subject filtering, added subject filters/badges to `BookmarksPage` and `ProgressPage`, and fixed `CodeBlock.tsx` dark syntax theme (`syntax` using `themes.oneDark`).
  - **Kotlin Content & Interactive Diagrams**: Added `<KotlinDiagram />` with 12 interactive visual diagrams, added `memory` & `interview` callout variants to `Callout.tsx`, added Kotlin abbreviations to `ttsTextProcessor.ts`, and authored **27 in-depth Kotlin lessons across 14 modules** under `src/content/kotlin/` covering fundamentals, null safety, scope functions, OOP/sealed/value classes, variance, sequences, extensions/delegation/DSLs, inline/reified/K2 bytecode, `Result`/cancellation traps, Java interop, Coroutines/Flow essentials, KSP/reflection, MockK/Turbine/KMP, and a Senior Interview Cheat Sheet.
- **Files Created / Modified**:
  - Created `src/utils/subjects.ts`, `src/pages/SubjectCurriculumPage.tsx`, `src/components/tutorial/KotlinDiagram.tsx`, and 27 MDX files under `src/content/kotlin/**`.
  - Updated `src/App.tsx`, `src/pages/HomePage.tsx`, `src/pages/TopicPage.tsx`, `src/pages/BookmarksPage.tsx`, `src/pages/ProgressPage.tsx`, `src/layouts/RootLayout.tsx`, `src/components/Sidebar.tsx`, `src/components/SearchModal.tsx`, `src/components/MobileHeader.tsx`, `src/components/BottomTabBar.tsx`, `src/components/CodeBlock.tsx`, `src/components/tutorial/Callout.tsx`, `src/utils/content.ts`, `src/utils/modules.ts`, `src/utils/search.ts`, `src/hooks/useSearch.ts`, `src/utils/ttsTextProcessor.ts`, `index.html`.
- **Verification**: `npm run lint` (0 errors, 11 pre-existing warnings), `npm run build` succeeded (2,261 modules transformed in 1.03s), 63 unique topic slugs verified (36 Compose + 27 Kotlin), dev server running via `npm run dev`.
- **Pending**: None.

## 2026-11-30 — Create Workspace Skill `create-droidhub-topic`
- **Goal**: Add a reusable project skill enabling creation of any new DroidHub subject/topic track matching Jetpack Compose and Kotlin in design, structure, research rigor, verification, memory updates, and commit+push workflow.
- **Files Created**:
  - `.agents/skills/create-droidhub-topic/SKILL.md` — Main 6-step skill runbook enforcing memory read/write, preserving existing topics (`src/content/modules/`, `src/content/kotlin/`), deep web research, A-to-Z interview-focused authoring, verification checks, and commit + push after adding a topic.
  - `.agents/skills/create-droidhub-topic/references/lesson-template.md` — Standardized MDX lesson template, Callout/QuickCheck patterns, and MDX v3 syntax rules (`question={'...'}` vs escaped `\"`).
  - `.agents/skills/create-droidhub-topic/references/wiring-checklist.md` — Exact integration guide across `subjects.ts`, `content.ts`, `modules.ts`, `SubjectCurriculumPage.tsx`, `Sidebar.tsx`, `HomePage.tsx`, `TopicPage.tsx`, `ttsTextProcessor.ts`, `App.tsx`, and `search.ts`.
  - `.agents/skills/create-droidhub-topic/scripts/verify_topics.mjs` — Automated MDX verification script validating globally unique slugs, folder-to-module parity, cross-references, and JSX attribute quote syntax.
- **Verification**: `verify_topics.mjs` passed across all 63 lessons (`14` Kotlin modules / `27` lessons, `18` Compose modules / `36` lessons); `npm run build` succeeded cleanly.
- **Pending**: None (uncommitted workspace changes await explicit commit/push request).

## 2026-11-30 — Add "Coroutines & Internal" Curriculum Track
- **Goal**: Promote `coroutines-internals` to an active DroidHub track titled **"Coroutines & Internal"** following `create-droidhub-topic`, without modifying existing Jetpack Compose or Kotlin lessons.
- **Key Decisions**:
  - **Existing Topics Preserved**: Zero modifications to `src/content/modules/**` (36 Compose lessons) or `src/content/kotlin/**` (27 Kotlin lessons).
  - **Promoted & Wired Subject**: Promoted `coroutines-internals` (`Coroutines & Internal`) in `src/utils/subjects.ts` (12 roadmap subjects remain `coming-soon`), wired glob + module ordering in `src/utils/modules.ts` & `src/utils/content.ts`, added `/coroutines` & `/coroutines-internals` routes in `src/App.tsx` & `src/layouts/RootLayout.tsx`, updated `SubjectCurriculumPage.tsx`, `HomePage.tsx` (3-column active grid + non-truncating card titles), `Sidebar.tsx` (wrap-friendly 3-track Subject Switcher without pill text truncation), `SearchModal.tsx`, `BookmarksPage.tsx`, `ProgressPage.tsx`, and `ttsTextProcessor.ts`.
  - **Interactive Diagrams & A-to-Z Lessons**: Created `src/components/tutorial/CoroutinesDiagram.tsx` with 10 interactive visuals (`threads-vs-coroutines`, `cps-state-machine`, `coroutine-context-chain`, `coroutine-start-modes`, `dispatchers-scheduler`, `job-state-machine`, `structured-concurrency-tree`, `cancellable-continuation`, `channel-buffer-modes`, `runtest-scheduler`), registered in `TopicPage.tsx`, and authored **22 lessons across 12 modules** under `src/content/coroutines/` covering CPS bytecode, `CombinedContext`, `CoroutineStart`, `DefaultScheduler`/`IO`/`Main.immediate`/`limitedParallelism`, `JobSupport` states, `Job` vs `SupervisorJob`, cooperative cancellation/`NonCancellable`/`runInterruptible`, `withTimeout` & `suspendCancellableCoroutine`, `CoroutineExceptionHandler` & `runCatching` traps, `Mutex`/`Semaphore`, `BufferedChannel` & `select`, Android scopes/`repeatOnLifecycle`, `runTest`/`TestCoroutineScheduler`/`backgroundScope`, and Senior Interview Cheat Sheet.
- **Files Created / Modified**:
  - Created `src/components/tutorial/CoroutinesDiagram.tsx` and 22 MDX files under `src/content/coroutines/**`.
  - Updated `src/utils/subjects.ts`, `src/utils/content.ts`, `src/utils/modules.ts`, `src/pages/SubjectCurriculumPage.tsx`, `src/pages/HomePage.tsx`, `src/components/Sidebar.tsx`, `src/pages/TopicPage.tsx`, `src/layouts/RootLayout.tsx`, `src/App.tsx`, `src/utils/ttsTextProcessor.ts`, `src/components/SearchModal.tsx`, `src/pages/BookmarksPage.tsx`, `src/pages/ProgressPage.tsx`, `.agents/memory/MEMORY.md`.
- **Verification**: `verify_topics.mjs` passed across 85 unique slugs (22 Coroutines + 27 Kotlin + 36 Compose); `npm run lint` (0 errors) and `npm run build` passed; live browser verified at `http://localhost:5173/`; committed and pushed to `origin/main`.
- **Pending**: None.

## 2026-11-30 — Senior/Lead A–Z Enhancement of Kotlin Curriculum (5–10 YOE)
- **Goal**: Audit and expand the **Kotlin** curriculum exclusively (`1.1` Fundamentals through `1.6` Interview Prep) into a complete Senior/Lead Android (5–10 YOE) A–Z learning path without altering Jetpack Compose (`src/content/modules/**`) or Coroutines & Internal (`src/content/coroutines/**`).
- **Key Decisions**:
  - **Existing Track Integrity Preserved**: Kept all 27 existing Kotlin slugs unchanged (so `composehub:progress` / `composehub:bookmarks` `localStorage` state remains intact) and touched zero Compose or Coroutines lessons.
  - **Expanded from 27 to 37 Lessons across 14 Modules**: Added **10 new Senior/Lead MDX lessons** covering every gap in sections `1.1`–`1.6`:
    - `kotlin-fundamentals/kotlin-introduction-vs-java.mdx` (Introduction to Kotlin, Kotlin vs Java architecture/trade-offs, interop migration rules; promoted as Kotlin `startSlug`)
    - `kotlin-fundamentals/kotlin-operators-strings-arrays.mdx` (Operators, bitwise infix flags, `StringConcatFactory` vs `buildString`, Kotlin 2.1+ `$$` multi-dollar templates, `IntArray` vs `Array<Int>`, `.contentEquals()`)
    - `kotlin-oop-classes/oop-pillars-abstract-vs-interface.mdx` (OOP pillars, Explicit API mode, Abstract Classes vs Interfaces + diamond `super<T>`, nested `class` vs `inner class` `this$0` Activity leak)
    - `kotlin-functions-lambdas/local-anonymous-references-closures.mdx` (Local functions, anonymous `fun()` local returns vs lambda non-local returns, callable `::` references, `Ref.*Ref` closures)
    - `kotlin-extensions-dsl/destructuring-typealias-contracts.mdx` (Positional `componentN` destructuring refactor hazards, `typealias` vs `@JvmInline value class`, `kotlin.contracts`)
    - `kotlin-inline-bytecode/jvm-art-memory-allocation.mdx` (HotSpot JVM vs Android ART `.dex`/`dex2oat`/Baseline Profiles/Zygote COW, Stack vs Heap vs Native, hidden boxing/allocation hotspots)
    - `kotlin-inline-bytecode/data-class-equals-hashcode-internals.mdx` (`copy$default` bitmask bytecode, `equals()`/`hashCode()` contract, `IntArray` reference-equality trap, `HashMap` mutable key corruption, `@ConsistentCopyVisibility`)
    - `kotlin-inline-bytecode/kotlin-suspend-compilation-internals.mdx` (K2 FIR → IR pipeline, `@Metadata` Protobuf blobs, `suspend` CPS `ContinuationImpl` `label` state machine & spill fields, tail-call zero-alloc optimization)
    - `kotlin-interview-mastery/kotlin-coding-problems-senior.mdx` (Thread-safe LRU Cache, Coroutine/Flow Debouncer, Iterative `deepFlatten`, Exponential Backoff + `CancellationException` safety, Monotonic `nanoTime()` Token Bucket Rate Limiter, Idiomatic refactor)
    - `kotlin-interview-mastery/kotlin-output-tricky-questions.mdx` (12 multi-concept Senior output-based puzzles & compiler explanations)
  - **Enhanced Existing Core Lessons**: Deepened `kotlin-basics-variables.mdx` (numeric types, `UInt`/`ULong`, no implicit widening, Type Inference & Explicit API Mode traps), updated `kotlin-memory-hooks-cheatsheet.mdx` with a 12-question **Basic / Intermediate / Advanced (5–10 YOE) Oral Interview Bank**, and updated module sort orders across reordered modules.
  - **Interactive Diagrams & Config**: Added 4 new diagrams (`anonymous-vs-lambda-return`, `jvm-art-memory`, `data-class-equals-internals`, `kotlin-compiler-pipeline`) to `src/components/tutorial/KotlinDiagram.tsx` (16 Kotlin diagrams total), updated `src/utils/subjects.ts` (`startSlug: 'kotlin-introduction-vs-java'`), updated module labels in `src/utils/content.ts`, and added JVM/ART abbreviations (`ART`, `AOT`, `JIT`, `DEX`, `COW`, `HPROF`, `FIR`, `STW`, `NPE`, `TLAB`) to `src/utils/ttsTextProcessor.ts`.
- **Verification**: `verify_topics.mjs` passed across 95 unique slugs (`37` Kotlin + `36` Compose + `22` Coroutines), `npm run lint` passed (0 errors), `npm run build` succeeded (`2,294` modules transformed in `1.14s`), `http://localhost:5173/` verified visually via browser across `/#/subjects/kotlin`, `/#/topics/jvm-art-memory-allocation`, `/#/topics/kotlin-output-tricky-questions`, and `/#/topics/local-anonymous-references-closures` with 0 console/page errors; changes left uncommitted as user did not request push.
- **Pending**: Commit/push when explicitly requested by user.

## 2026-11-30 — Senior/Lead A–Z Enhancement of Multithreading, Coroutines & Flow Curriculum (5–10 YOE)
- **Goal**: Audit and expand the **Coroutines & Internal** curriculum exclusively (`2.1` Threading Fundamentals through `2.6` Coroutines & Flow Interview Prep) into an A–Z Senior/Lead Android learning path without touching Jetpack Compose (`src/content/modules/**`) or Kotlin lessons (`src/content/kotlin/**`).
- **Key Decisions**:
  - **Existing Track Integrity Preserved**: Kept all 22 existing Coroutines slugs unbroken (`localStorage` compatibility) and modified zero Compose or Kotlin lessons.
  - **Expanded from 22 to 32 Lessons across 15 Modules** by adding **3 new structured modules** and **10 new Senior/Lead MDX lessons**:
    - `coroutines-threading-fundamentals`:
      - `coroutines-process-threads-lifecycle.mdx` (Process vs Thread, Main/Looper & ANR vs Background threads, 6 `Thread.State` transitions, `ThreadPoolExecutor` / `ExecutorService`, `Runnable` vs `Callable`/`Future`)
      - `coroutines-synchronization-locks-memory.mdx` (JMM happens-before visibility, Race Conditions, Coffman Deadlocks + prevention, `@Volatile`, `AtomicInteger` CAS, `synchronized` vs `ReentrantLock`)
    - `coroutines-flow-api`:
      - `coroutines-flow-fundamentals-internals.mdx` (Cold vs Hot Flow, builders + `callbackFlow` `awaitClose`, `AbstractFlow`, `SafeCollector` Context Preservation, `@RestrictsSuspension`, Exception Transparency, Operator Fusion)
      - `coroutines-flow-operators-combining.mdx` (Intermediate vs Terminal operators, `map`/`filter`/`transform`, `flatMapConcat`/`flatMapMerge`/`flatMapLatest`, `combine` vs `zip` vs `merge`, `.catch` upstream & `.retryWhen`)
      - `coroutines-flow-context-backpressure.mdx` (`flowOn` upstream `ChannelFlowOperator` + `FusibleFlow` fusion, `buffer`, `conflate`, `collectLatest` backpressure)
      - `coroutines-stateflow-sharedflow-channels.mdx` (`StateFlow` equality conflation & atomic CAS `.update {}`, `SharedFlow` array Ring Buffer + loitering `null` guard + `tryEmit` buffer trap, `stateIn`/`shareIn` `WhileSubscribed(5_000)`, Channels vs Flows matrix)
    - `coroutines-practical-patterns`:
      - `coroutines-practical-api-concurrency.mdx` (Sequential vs Parallel `async` calls, `coroutineScope` vs `supervisorScope` + `runCatchingCancellable`, cancellation on screen exit via `viewModelScope`/Retrofit, exponential backoff retry + jitter)
      - `coroutines-practical-search-pagination-mvi.mdx` (Search `debounce` + `distinctUntilChanged` + `flatMapLatest` with inner `.catch`, `Mutex`-guarded infinite scroll pagination, `StateFlow` MVI, one-off `Channel(BUFFERED)` vs `SharedFlow` events)
    - `coroutines-interview-mastery`:
      - `coroutines-flow-coding-problems.mdx` (Custom `Flow.retryWithBackoff`, `SingleFlightCache` `Mutex`+`Deferred`, bounded `Semaphore` + `supervisorScope` batching, search pipeline, `callbackFlow`/`suspendCancellableCoroutine` wrapper)
      - `coroutines-flow-output-tricky-questions.mdx` (12 output puzzles covering `supervisorScope`, `flowOn`, `StateFlow` conflation, `SharedFlow.tryEmit`, `flatMapLatest`, `combine` vs `zip`, `launch(SupervisorJob())`, `Mutex` self-deadlock, `advanceTimeBy`+`runCurrent()`)
  - **Enhanced Existing Lessons & Interactive Diagrams**: Expanded `coroutines-internals-cheatsheet.mdx` (`order: 3`) with Threading + Flow Internals matrix rows, 4th 30-second script, and a 12-question **Basic / Advanced / Internal Working Tiered Interview Bank**; added 4 interactive diagrams (`thread-lifecycle-pool`, `flow-internals-pipeline`, `flow-backpressure-modes`, `hotflow-ring-buffer`) to `src/components/tutorial/CoroutinesDiagram.tsx` (14 diagrams total); updated `src/utils/subjects.ts` (`startSlug: 'coroutines-process-threads-lifecycle'`), `src/utils/content.ts`, and `src/utils/ttsTextProcessor.ts` (`JMM`, `DB`).
- **Verification**: `verify_topics.mjs` passed across `105` unique slugs (`32` Coroutines across `15` modules, `37` Kotlin across `14` modules, `36` Compose across `18` modules), `npm run lint` passed (`0` errors, 11 pre-existing warnings), `npm run build` succeeded (`2,304` modules transformed in `1.50s`), live UI verified at `http://localhost:5173/` across `/#/subjects/coroutines-internals`, `/#/topics/coroutines-process-threads-lifecycle`, `/#/topics/coroutines-flow-context-backpressure`, `/#/topics/coroutines-stateflow-sharedflow-channels`, and `/#/topics/coroutines-flow-output-tricky-questions` with `0` console errors; changes left uncommitted per project rules.
- **Pending**: Commit/push when explicitly requested by user.

## 2026-11-30 — Home Page Single-Line Coroutines & Flow Label + `hh:mm` Duration Formatting
- **Goal**: Replace `"Concurrency & Internals"` / `"Coroutines & Internal"` on the Home Page with `"Concurrency"` / `"Coroutines & Flow"` on a single line, and display reading time totals in `hh:mm` format (e.g., `05:44 hrs`, `17:02 hrs`) instead of raw minutes (`344m`).
- **Files Modified**:
  - [subjects.ts](file:///Users/devesh/Desktop/web/compose/src/utils/subjects.ts) — Updated `coroutines-internals` entry to `title: 'Coroutines & Flow'` and `accentLabel: 'Concurrency'`.
  - [content.ts](file:///Users/devesh/Desktop/web/compose/src/utils/content.ts) — Added `formatDurationHHMM(totalMinutes)` helper formatting minutes as zero-padded `HH:MM`.
  - [HomePage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/HomePage.tsx) — Updated hero link label to `Coroutines & Flow`, enforced single-line `whitespace-nowrap` heading/accent sizing in `ActiveSubjectCard`, formatted hero duration (`17:02 hrs`) and track totals (`05:55 hrs`, `05:44 hrs`, `05:23 hrs`), and kept card footer/buttons on clean single rows.
  - [SubjectCurriculumPage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/SubjectCurriculumPage.tsx), [Sidebar.tsx](file:///Users/devesh/Desktop/web/compose/src/components/Sidebar.tsx), and [ProgressPage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/ProgressPage.tsx) — Applied `formatDurationHHMM` across curriculum hero/module totals, sidebar footer, and progress stats (`00:00/17:02` with `mediumValue` sizing to prevent truncation).
- **Verification**: `npm run lint` (`0` errors) and `npm run build` (`tsc -b && vite build`, `1.20s`) passed; live browser verified at `http://localhost:5173/` across `/#/`, `/#/subjects/coroutines-internals`, and `/#/progress` at desktop viewports (`1280x800` & `1040x800`) with `0` console errors and zero wrapping/truncation.
- **Pending**: Commit/push when explicitly requested by user.

## 2026-11-30 — Remove `Ready` Tag from Active Learning Tracks Cards
- **Goal**: Remove the `Ready` badge from all Active Learning Tracks cards on the Home Page (`HomePage.tsx`).
- **Files Modified**:
  - [HomePage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/HomePage.tsx) — Removed the `Ready` pill badge from `ActiveSubjectCard` and simplified the card header row while preserving single-line `Kotlin`, `Jetpack Compose`, and `Coroutines & Flow` headings (`Coming Soon` tags on upcoming roadmap cards left intact).
- **Verification**: `npm run lint` (`0` errors), `npm run build` (`1.27s`), and live browser verification at `http://localhost:5173/#/` (`1280x800`, `0` console errors) confirmed zero `Ready` tags on Active Learning Tracks and single-line card headings (`27.5px` height across all 3 tracks).
- **Pending**: Commit/push when explicitly requested by user.

## 2026-11-30 — Shared Brand Logos & Consistent Topic/Subject Icons (`SubjectIcon`)
- **Goal**: Always display the matching technology logo/icon in front of every subject and topic across the entire DroidHub UI.
- **Files Created / Modified**:
  - Created [SubjectIcon.tsx](file:///Users/devesh/Desktop/web/compose/src/components/SubjectIcon.tsx) — Unified logo/icon component featuring custom inline SVG brand marks (`brand` and `mono` variants with `useId()`-scoped gradients) for **Kotlin** (K-flag ribbon), **Jetpack Compose** (layered prism), and **Coroutines & Flow** (dual async wave), plus consistent track icons for all 12 upcoming Android/internals topics (`Flow`, `ThreadPool`, `Dagger 2`, `Hilt`, `MVVM`, `Clean Arch`, `Jetpack`, `ViewModel`, `LiveData`, `Room DB`, `Multipart & OAuth`, `Retrofit & OkHttp`).
  - Updated [HomePage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/HomePage.tsx), [Sidebar.tsx](file:///Users/devesh/Desktop/web/compose/src/components/Sidebar.tsx), [SubjectCurriculumPage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/SubjectCurriculumPage.tsx), [TopicPage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/TopicPage.tsx), [ProgressPage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/ProgressPage.tsx) (also switching per-subject summary cards to `lg:grid-cols-3` and fixing subtitle/checklist subject badges), [BookmarksPage.tsx](file:///Users/devesh/Desktop/web/compose/src/pages/BookmarksPage.tsx), and [SearchModal.tsx](file:///Users/devesh/Desktop/web/compose/src/components/SearchModal.tsx) to use `<SubjectIcon />` consistently everywhere tracks or topics appear.
- **Verification**: `npm run lint` (`0` errors), `npm run build` (`tsc -b && vite build`, `2,305` modules transformed in `1.18s`), and live browser verification at `http://localhost:5173/` (`1280x800`, `0` console errors) across `/#/`, the Search Modal, and `/#/progress` confirmed crisp custom SVG brand marks and consistent topic icons everywhere.
- **Pending**: Commit/push when explicitly requested by user.

## 2026-11-30 — Commit & Push Complete Kotlin, Coroutines & Flow, UI Polish & Roadmap Docs
- **Goal**: Inspect all uncommitted changes (including `docs/` roadmap docs), create a new commit on `main`, and push to `origin/main`.
- **Verification**: `verify_topics.mjs` passed across `105` unique slugs (`37` Kotlin, `36` Jetpack Compose, `32` Coroutines & Flow); `npm run build` passed (`2,305` modules in `1.23s`).
- **Pending**: None.

## 2026-11-30 — Create Workspace Skill `droidhub-roadmap-curriculum`
- **Goal**: Build a reusable skill from `docs/topics.txt` (18 Groups) and `docs/doc-1.docx`, `docs/doc-2.docx`, `docs/doc-3.docx` (`Q1–Q127` + Machine Coding + DSA practice lists) targeting 5–10 YOE Senior/Lead Android Developer interviews with 100% question mapping, missing-topic creation, foundations-before-questions pedagogy, plain-English simplification + online research, content preservation without repetition, and minimal-bold formatting.
- **Files Created**:
  - `.agents/skills/droidhub-roadmap-curriculum/SKILL.md` — Master runbook enforcing all 4 curriculum mandates, online research, DroidHub wiring integration, audit/build verification, memory updates, and git rules.
  - `.agents/skills/droidhub-roadmap-curriculum/references/question-to-topic-map.md` — Complete 1-to-1 audit ledger mapping every `Q1..Q127` plus Machine Coding (`MC-1..MC-5` + Product Listing practice) and DSA extra items (`DSA-C1..11`) to `docs/topics.txt` sections and DroidHub slugs, explicitly flagging missing topics/subtopics (`AI for Android Developers` `Q71–Q84`, `5.2 Design Patterns` missing `Factory Method`/`State`/`Chain of Responsibility`, and payment idempotency `Q51`).
  - `.agents/skills/droidhub-roadmap-curriculum/references/roadmap-index.md` — Index of all 18 Groups in `docs/topics.txt`, DroidHub subject coverage status, and missing subtopic expansion rules.
  - `.agents/skills/droidhub-roadmap-curriculum/references/formatting-and-pedagogy.md` — Foundations-first lesson structure, Senior 5–10 YOE depth criteria, MDX v3 safety rules, and strict bold-restraint formatting guide.
  - `.agents/skills/droidhub-roadmap-curriculum/scripts/extract_docx_questions.py` — Python 3 stdlib CLI extracting Groups/Q ranges from `doc-1/2/3.docx` and section outlines from `docs/topics.txt`.
  - `.agents/skills/droidhub-roadmap-curriculum/scripts/audit_question_mapping.mjs` — Automated auditor checking `127/127` unique question mapping integrity, pedagogy section ordering, MDX v3 JSX syntax, and dense-bold watchlist metrics.
- **Verification**: `audit_question_mapping.mjs` passed (`127/127` mapped, `0` duplicates, `0` pedagogy order warnings across `105` MDX files; `182` dense-bold baseline lines noted); `extract_docx_questions.py` verified across `--list`, `--questions Q1..Q127`, and `--topics`; `verify_topics.mjs` and `npm run build` passed (`2,305` modules in `1.17s`). Changes left uncommitted per project rules.
- **Pending**: Commit/push or execute curriculum rollout against specific Groups when requested by user.

## 2026-12-01 — Suggest Top 10 Project Names (No Code Changes)
- **Goal**: Brainstorm and recommend the top 10 project names tailored to the platform's Android internals, Kotlin/Compose/Coroutines tracks, and 5–10 YOE Senior/Lead interview positioning.
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only; zero code files modified).
- **Pending**: Rename branding across the app only if the user picks a name and requests implementation.

## 2026-12-09 — Check Total Git Commits (No Code Changes)
- **Goal**: Count total commits in the repository (`HEAD`, `origin/main`, and `--all`).
- **Result**: `15` commits on local `main` (`HEAD`, tip `174a9da`), `15` commits on `origin/main` (tip `680dfa0`), and `16` unique commits across all refs (`14` shared + `1` divergent tip on each).
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only; zero code files modified).
- **Pending**: None.

## 2026-12-09 — Check Git Author Name & Email (No Code Changes)
- **Goal**: Inspect commit author/committer name & email across all commits and current git config.
- **Result**: All `16` commits (`--all`) and `git config` (`user.name`, `user.email`) match `Devesh Ailani <devesh.ailani@lenskart.in>`.
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only; zero code files modified).
- **Pending**: None.

## 2026-12-09 — Rewrite All Commit Authors & Emails to `devesh.ailani@gmail.com`
- **Goal**: Update Author and Committer name (`Devesh Ailani`) and email (`devesh.ailani@gmail.com`) across all commits on `main` and configure repo-local git identity.
- **Actions**:
  - Ran `git filter-branch --env-filter` across `--branches --tags`, rewriting all `15` commits on `main` (new tip `2e1dd6e`, matching original tree `d42d4936f0ff2269680eafcfe0b5b61feb2f11f8` and original timestamps).
  - Removed `refs/original/refs/heads/main` backup ref after verification.
  - Updated repo-local git config (`user.name` = `Devesh Ailani`, `user.email` = `devesh.ailani@gmail.com`; global `~/.gitconfig` untouched).
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only; zero code files modified).
- **Pending**: Remote `origin/main` (`680dfa0`) was not pushed per project rules; force-push (`git push --force-with-lease origin main`) when user requests.

## 2026-12-09 — Force-Push Rewritten `main` to `origin/main`
- **Goal**: Force-push the rewritten `main` branch (`2e1dd6e`) to `https://github.com/DeveshAilani/composehub.git` on explicit user request.
- **Result**: `git push --force-with-lease origin main` succeeded (`680dfa0...2e1dd6e main -> main (forced update)`). All `15` commits across `main` and `origin/main` now have `Devesh Ailani <devesh.ailani@gmail.com>`.
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only; zero code files modified).
- **Pending**: `.agents/memory/MEMORY.md` has local task log updates (uncommitted).

## 2026-12-09 — Add Project Git Commit Identity Rule to `GEMINI.md`
- **Goal**: Require every commit in this project to use Name `Devesh Ailani` and Email `devesh.ailani@gmail.com`.
- **Files Modified**:
  - `GEMINI.md` — Added bullet to Section 3 (`Git Commit & Push Behavior`) mandating Author/Committer Name `Devesh Ailani` and Email `devesh.ailani@gmail.com` for all project commits.
  - `.agents/memory/MEMORY.md` — Appended entry for this rule update.
- **Pending**: None.

## 2026-12-09 — Commit & Push Commit Identity Rule and Memory Updates
- **Goal**: Create a new commit with updated `GEMINI.md` and `.agents/memory/MEMORY.md` using `Devesh Ailani <devesh.ailani@gmail.com>`, and push to `origin/main`.
- **Included Changes**: `GEMINI.md`, `.agents/memory/MEMORY.md`.
- **Pending**: None.

## 2026-12-09 — Create Topic-Wise Android Interview Study Guide Markdown
- **Goal**: Read `docs/topics.txt`, `docs/doc-1.docx` (`Q1–Q70`), `docs/doc-2.docx` (`Q71–Q104` + Machine Coding + Extra DSA), and `docs/doc-3.docx` (`Q105–Q127`), organize all topic groups, topics, and subtopics, and map/embed every interview question & answer into a single self-contained Markdown guide.
- **Files Created / Modified**:
  - Created [`docs/android-interview-topic-wise-guide.md`](file:///Users/devesh/Desktop/web/compose/docs/android-interview-topic-wise-guide.md) (`4,427` lines) covering all `18` original Groups (`123` Topics, `1,119` Subtopics from `docs/topics.txt`), plus **Group 19: AI for Android Developers** (`19.1–19.3`, `Q71–Q84`) and missing subtopics (`Simple Factory`, `Factory Method`, `State`, `Chain of Responsibility`, `Payment Idempotency`, `Scalable Checkout`, Machine Coding & DSA prep sections), with full Q&As, Kotlin code blocks, tables, Big-O notation, cross-links, and a `1–127` + MC/DSA Master Index.
  - Updated `.agents/memory/MEMORY.md`.
- **Verification**: Audited `100%` coverage of all `18` Groups/`123` Topics/`1,119` Subtopics from `docs/topics.txt`, `127/127` unique questions (`Q1–Q127`) with `0` missing/duplicates, `837` internal anchor links (`0` broken), balanced code fences (`98` fence markers), and zero leftover HTML-export artifacts; changes left uncommitted per project git rules.
- **Pending**: Commit/push when explicitly requested by user.

## 2026-12-09 — Verify All `.docx` Questions Present in Topic-Wise Guide (No Code Changes)
- **Goal**: Confirm whether every question across `docs/doc-1.docx`, `docs/doc-2.docx`, and `docs/doc-3.docx` is present in `docs/android-interview-topic-wise-guide.md`.
- **Result**: Verified **Yes** — `127/127` numbered questions (`Q1–Q127`), all `23` inline `?` follow-ups, all Machine Coding problems (`MC-1..5` + `7` additional exercises + Product Listing spec), and all `12` extra DSA problems are present (`0` missing).
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only).
- **Pending**: None.

## 2026-12-09 — Verify No Extra Questions Added to Topic-Wise Guide (No Code Changes)
- **Goal**: Confirm whether `docs/android-interview-topic-wise-guide.md` contains any extra questions outside `docs/doc-1.docx`, `docs/doc-2.docx`, `docs/doc-3.docx`, and `docs/topics.txt`.
- **Result**: Verified **No** — `0` extra `Q#` headings (`127/127` match `.docx`), `0` extra `MC-#` headings (`5/5` match `.docx`), and `0` extra `?` lines outside source `.docx` and `topics.txt` files.
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only).
- **Pending**: None.

## 2026-12-09 — Create Phased Plan to Re-Organize & Upgrade Tutorial From Topic-Wise Guide
- **Goal**: Audit `src/` against `docs/android-interview-topic-wise-guide.md` (`19` Groups, `126` Topics, `Q1–Q127`, `MC-1..5`, `DSA-1..12`) and produce an ordered, parallelized, easy-to-validate execution plan before modifying any application files.
- **Artifact Created**: `implementation_plan.md` (Phases `0–7` covering Schema/Star UI/Validator foundation, parallel Wave `1–5` track updates/creations after web research, off-guide Q&A pruning, Simple/Mid/Complex examples, and final audit/build/browser QA).
- **Files Modified**: `.agents/memory/MEMORY.md` (task log only; zero `src/` edits made yet).
- **Pending**: User approval/decisions on legacy slug redirects, cohesive lesson granularity (`~140–165` lessons), off-guide `## Interview Q&A` pruning, and transitioning `"coming-soon"` cards into the `19` Guide Groups.

## 2026-12-10 — Implementation Progress Audit (Phases 0–3 Complete; Waves 3–5 Pending) & Build Check
- **Goal**: Verify production build (`npm run build`), lint (`npm run lint`), dev server (`npm run dev`), and audit exact progress against `implementation_plan.md` (Phases `0–7`) after Wave 2 subagents stopped mid-run.
- **Completed & Verified**:
  - **Phase 0 & Phase 1**: Schema (`isImportant`, `interviewQuestions`, `guideGroup`, `guideTopic`), 19-Group navigation & registry (`src/utils/subjects.ts`, `src/utils/content.ts`, `src/utils/modules.ts`, `src/utils/search.ts`), Star (`★`) badges (`src/components/ImportantBadge.tsx`, `HomePage.tsx`, `SubjectCurriculumPage.tsx`, `Sidebar.tsx`, `TopicPage.tsx`, `SearchModal.tsx`, `BookmarksPage.tsx`, `ProgressPage.tsx`, `SubjectIcon.tsx`, `ttsTextProcessor.ts`), `AndroidGuideDiagram.tsx`, updated formatting template, and `.agents/skills/droidhub-roadmap-curriculum/scripts/audit_guide_alignment.mjs`.
  - **Phase 2 (Wave 1 — `GROUP 01, 02, 09`)**: `100` lessons across `23` topic modules (`1.1–1.6`, `2.1–2.6`, `9.1–9.11`), `23` ★ starred lessons, `28` unique guide questions (`Q1–Q20`, `Q38–Q45`), `0` errors in `audit_guide_alignment.mjs`, plus non-Compose modules relocated out of `src/content/modules/`.
  - **Phase 3 (Wave 2 — `GROUP 03, 04, 05, 11, 16`)**: All `5` Groups on disk actually pass `audit_guide_alignment.mjs` with `0` errors (`44` lessons across `34` topic modules, `23` ★ starred, `43` unique guide questions: `Q21–Q25`, `Q27–Q37`, `Q50`, `Q52–Q54`, `Q105–Q127`).
  - **Pre-relocated Placeholders**: `database-offline/6-3-room-database/room-datastore-persistence.mdx` (`GROUP 06`) and `networking-api/7-2-retrofit/networking-retrofit-coil.mdx` (`GROUP 07`) moved from Compose (`interviewQuestions: []`).
- **Verification**:
  - `verify_topics.mjs`: Passed across `146` unique slugs (`0` errors).
  - `audit_guide_alignment.mjs --groups 01,02,03,04,05,09,11,16`: `8/8` implemented Groups (`144` lessons, `46` ★ starred, `71` unique questions) passed `100%`.
  - Full `audit_guide_alignment.mjs` across all `19` Groups: `71 / 134` guide items covered (`53.0%`), `63` `missing-guide-question` errors across remaining Phases `4–6` (`GROUP 06, 07, 08, 10, 12, 13, 14, 15, 17, 18, 19`).
  - `npm run lint`: Passed (`0` errors, `11` warnings); `npm run build` (`tsc -b && vite build`): Passed (`2348` modules, `1.33s`); `npm run dev` running on `http://localhost:5173/`.
- **Pending**: Phases `4` (Wave 3: `GROUP 06, 07, 08, 10, 12`), `5` (Wave 4: `GROUP 13, 14, 15, 19`), `6` (Wave 5: `GROUP 17, 18`), and `7` (Final full audit, build, browser QA).

## 2026-12-10 — Complete Phase 4 (Wave 3: GROUP 06, 07, 08, 10, 12)
- **Goal**: Author and upgrade all Wave 3 tracks (`GROUP 06` Database & Offline-First, `GROUP 07` Networking & API Integration, `GROUP 08` Background Processing & WorkManager, `GROUP 10` Android Security & APK Optimization, `GROUP 12` Testing & Code Quality) with 2025/2026 Android updates, zero off-guide Q&As, ★ metadata, and Simple/Mid-Level/Complex examples.
- **Files Created / Modified**:
  - `src/content/database-offline/` (`7` modules, `7` lessons, `1` ★ starred: `Q47, Q48` — preserved `room-datastore-persistence` slug while upgrading in-place).
  - `src/content/networking-api/` (`7` modules, `8` lessons, `3` ★ starred: `Q46, Q49, Q51` — preserved `networking-retrofit-coil` slug while upgrading in-place).
  - `src/content/background-workmanager/` (`4` modules, `4` lessons, `1` ★ starred: `Q26` — includes Android 14–16 FGS timeout caps).
  - `src/content/security-apk/` (`5` modules, `5` lessons, `2` ★ starred: `Q55, Q56` — covers `EncryptedSharedPreferences` deprecation -> DataStore + Tink + Keystore, R8 Full Mode, 16 KB ELF page size alignment).
  - `src/content/testing-quality/` (`6` modules, `6` lessons, `3` ★ starred: `Q57, Q58, Q59` — covers MockK, Turbine, `runTest`, Paparazzi/Roborazzi, Detekt/Lint).
  - `src/utils/subjects.ts` — Updated `startSlug` pointers for all 5 Wave 3 subjects to their first module lesson slugs (`db-fundamentals-sql-joins-normalization`, `networking-http-rest-oauth-multipart`, `background-execution-doze-services-limits`, `security-keystore-tink-ssl-owasp`, `testing-fundamentals-pyramid-tdd`).
- **Verification**:
  - `verify_topics.mjs`: Passed (`174` unique slugs, `0` errors).
  - `audit_guide_alignment.mjs --groups 01,02,03,04,05,06,07,08,09,10,11,12,16`: **100% PASSED** across `13/19` Groups (`174` lessons, `56` ★ starred, `82` unique guide questions, `0` errors).
  - Full `audit_guide_alignment.mjs`: `82 / 134` (`61.2%`) covered; remaining `52` items are strictly in Phases `5–6` (`GROUP 13, 14, 15, 17, 18, 19`).
  - `npm run lint`: Passed (`0` errors, `11` warnings); `npm run build`: Passed (`2,376` modules, `1.58s`); `npm run dev` running on `http://localhost:5173/`.
- **Pending**: Phase `5` (Wave 4: `GROUP 13, 14, 15, 19`), Phase `6` (Wave 5: `GROUP 17, 18`), and Phase `7` (Final full audit, build, browser QA).

## 2026-12-10 — Commit & Push Phases 0–4 DroidHub Curriculum Re-Organization
- **Goal**: Restore linear history atop `origin/main` (`c1ad9d8`, undoing local amend `fc17dd2` cleanly via `git reset --soft c1ad9d8`), create a new commit using `Devesh Ailani <devesh.ailani@gmail.com>` covering `docs/android-interview-topic-wise-guide.md` and Phases `0–4` (`13/19` Groups, `174` lessons, `82` Qs, Star badge UI & validator), and push to `origin/main`.
- **Included Changes**: `GEMINI.md`, `docs/android-interview-topic-wise-guide.md`, `.agents/`, `src/`.
- **Pending**: Phase `5` (Wave 4: `GROUP 13, 14, 15, 19`), Phase `6` (Wave 5: `GROUP 17, 18`), and Phase `7` (Final full audit, build, browser QA).

## 2026-12-10 — Complete Phase 5 (Wave 4: GROUP 13, 14, 15, 19)
- **Goal**: Author all Wave 4 tracks (`GROUP 13` Machine Coding, `GROUP 14` Android System Design, `GROUP 15` Advanced Android Engineering, `GROUP 19` AI for Android Developers) with 2025/2026 accuracy, zero off-guide Q&As, ★ metadata, interactive diagrams, and Simple/Mid-Level/Complex examples.
- **Files Created**:
  - `src/content/machine-coding/` (`4` modules, `5` ★ lessons covering `Q65, Q85–Q89`, `MC-1..5`, and `MC-PRACTICE` `60–90` min Product Listing spec).
  - `src/content/system-design/` (`13` modules, `13` lessons, `4` ★ starred covering `Q60–Q62, Q64`, `<AndroidGuideDiagram type="image-loader-pipeline" />`, `<AndroidGuideDiagram type="checkout-state-machine" />`, WhatsApp, Stories, Nearby/Live Location, App Links).
  - `src/content/advanced-android/` (`4` modules, `4` lessons, `1` ★ starred covering `Q63` SDUI, Native/KMP vs Flutter Impeller vs RN New Architecture, Real-time WebSockets, Maven Central via Sonatype Central Portal & Binary Compatibility Validator).
  - `src/content/ai-for-android/` (`3` modules, `5` ★ lessons covering all `14` questions `Q71–Q84`, Gemini Nano/AICore & ML Kit GenAI APIs, BFF + SSE Flow streaming `<AndroidGuideDiagram type="ai-bff-streaming" />`, Tool Calling, Evals, AI Coding Agents & Enterprise Security).
- **Verification**:
  - All `17/17` implemented subject `startSlug` pointers in `src/utils/subjects.ts` verified `OK`.
  - `verify_topics.mjs`: Passed (`201` unique slugs, `0` errors).
  - `audit_guide_alignment.mjs --groups 01..16,19`: **100% PASSED** across `17/19` Groups (`110` modules, `201` lessons, `71` ★ starred, `113` unique guide items, `0` errors).
  - Full `audit_guide_alignment.mjs`: `113 / 134` (`84.3%`) covered; remaining `21` items belong strictly to **Phase 6** (`GROUP 17` DSA & `GROUP 18` Career).
  - `npm run lint`: Passed (`0` errors, `11` warnings); `npm run build`: Passed (`2,403` modules, `1.75s`); `npm run dev` running on `http://localhost:5173/`.
- **Pending**: Phase `6` (Wave 5: `GROUP 17` DSA, `GROUP 18` Career) and Phase `7` (Final 19-Group audit, build & live browser QA).

## 2026-12-10 — Commit & Push Phase 5 (Wave 4: GROUP 13, 14, 15, 19)
- **Goal**: Commit all Phase 5 tracks (`27` new lessons across Machine Coding, System Design, Advanced Android, AI for Android) plus `.agents/memory/MEMORY.md` as a new commit authored/committed by `Devesh Ailani <devesh.ailani@gmail.com>` and push to `origin/main`.
- **Included Changes**: `src/content/machine-coding/`, `src/content/system-design/`, `src/content/advanced-android/`, `src/content/ai-for-android/`, `.agents/memory/MEMORY.md`.
- **Pending**: Phase `6` (Wave 5: `GROUP 17, 18`) and Phase `7` (Final 19-Group audit, build & live browser QA).

## 2026-12-10 — Complete Phase 6 (Wave 5: GROUP 17 & GROUP 18) — 100% of All 19 Guide Groups Complete
- **Goal**: Author final Wave 5 tracks (`GROUP 17` Data Structures & Algorithms, `GROUP 18` Career, Resume & Interview Preparation) and pass full 19-Group guide alignment audit, content verification, lint, and production build.
- **Files Created**:
  - `src/content/dsa-algorithms/` (`10` modules `17.1–17.10`, `10` lessons, `9` ★ starred covering `Q90–Q104` + `DSA-EXTRAS` all `12` extra must-practice DSA problems & `7-Step` Senior protocol with Brute-Force/Simple, Optimal/Mid-Level, and Production/Complex implementations).
  - `src/content/career-interview/` (`6` modules `18.1–18.6`, `6` lessons, `3` ★ starred covering `Q66–Q70`, STAR debugging, Strangler-Fig refactoring, RFC conflict resolution, Code Review standards, `30-item` Revision Checklist, `3-Level` prep strategy, and Design Pattern tiers).
- **Full-Repo Verification (`ALL 19 GROUPS`)**:
  - All `19/19` subject `startSlug` pointers in `src/utils/subjects.ts` verified `OK`; `126/126` topic modules populated.
  - `verify_topics.mjs`: **Passed** (`217` unique slugs, `0` errors).
  - `audit_guide_alignment.mjs` (ALL `19` Groups): **100% PASSED** (`217` lessons audited, `83` ★ starred, `134 / 134` unique guide items covered — `Q1–Q127`, `MC-1..5`, `MC-PRACTICE`, `DSA-EXTRAS` — `0` errors, `0` off-guide Q&As).
  - `npm run lint`: **Passed** (`0` errors, `11` warnings); `npm run build` (`tsc -b && vite build`): **Passed** (`2,419` modules transformed, `1.98s`); `npm run dev` running on `http://localhost:5173/`.
- **Pending**: Optional **Phase 7 Subtask 7.3** (Live Browser QA walkthrough on `http://localhost:5173/`) and commit/push when requested.

## 2026-12-10 — Complete Phase 7 (Live Browser QA) & Commit/Push Wave 5
- **Goal**: Execute Phase 7 Subtask 7.3 live browser QA across `http://localhost:5173/`, record final verification in memory, and commit & push Phase 6–7 (`GROUP 17`, `GROUP 18`, `.agents/memory/MEMORY.md`) to `origin/main` using `Devesh Ailani <devesh.ailani@gmail.com>`.
- **Browser QA Results (`http://localhost:5173/`)**:
  - **0 console errors** and **0 uncaught runtime errors** across mobile (`442x861`) and desktop (`1280x860`) viewports.
  - Verified `/` Home Hub (`19` Topic Groups, `217` lessons, `83 ★ Most-Asked Topics`, priority filters & `Has ★ Q&As` toggle), `/#/subjects/dsa-algorithms` & `/#/subjects/ai-for-android` (`★ Most Asked` filter), 19-Group Sidebar switcher + `★ Important only` toggle, `/#/topics/ai-bff-architecture-streaming-flow` (`AndroidGuideDiagram` interactive steps + `Simple / Mid-Level / Complex` Q&As), `/#/topics/dsa-12-extra-problems-senior-protocol` (`DSA-EXTRAS` + `QuickCheck`), Search Modal (`Q15`, `Q109`, `Q77`), `/#/bookmarks`, and `/#/progress` (`126` module rows).
- **Pending**: None — all Phases `0–7` of `implementation_plan.md` are 100% complete.

## 2026-12-13 — Add Important Links Section to `README.md` & Commit/Push
- **Goal**: Add 6 key Android/DSA study links (`NeetCode 150`, `Outcome School Curriculum topic list`, `Amit Shekhar Interview Q&A`, `DSA by Chintan`, `LRU cache`, `Outcome School Android Program`) to `README.md` directly before `## Features`, then commit and push.
- **Files Modified**:
  - [`README.md`](file:///Users/devesh/Desktop/web/compose/README.md) — Added `## Important Links` section with all 6 links directly before `## Features`.
  - `.agents/memory/MEMORY.md` — Recorded this task entry.
- **Notes**: Pre-existing uncommitted Hindi explanation test changes (`src/`, `public/audio/`, and the `2026-12-10` Hindi memory entry) were left untouched in the working tree and excluded from this commit/push.
- **Pending**: Commit/push earlier Hindi explanation test feature only if/when explicitly requested by user.
