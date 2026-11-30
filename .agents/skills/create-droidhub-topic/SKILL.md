---
name: create-droidhub-topic
description: >-
  Use this skill whenever the user asks to create or add a new main subject/topic
  track in DroidHub (such as Dagger, Hilt, Coroutines Internals, Flow API, ThreadPool,
  MVVM, Clean Architecture, Room, ViewModel Internals, Build Your Own LiveData,
  Multipart & OAuth 2.0, Retrofit & OkHttp Internals) similar to Kotlin or Jetpack Compose.
  Handles deep internet research, A-to-Z interview-focused MDX lesson authoring, interactive
  diagrams, project wiring without modifying existing subjects, memory updates, verification,
  and committing/pushing once complete.
---

# Create a New DroidHub Subject / Topic Track

Follow this runbook to create a complete, interactive, A-to-Z learning track in DroidHub that matches **Jetpack Compose** and **Kotlin** in structure, design, UX, and interview depth.

## Non-Negotiable Rules

1. **Read Memory First**: Read `.agents/memory/MEMORY.md` before planning or editing any file.
2. **Never Modify Existing Topics**: Do **NOT** edit, rename, or delete any existing subject lessons under `src/content/modules/` (Jetpack Compose), `src/content/kotlin/` (Kotlin), or any previously completed subject folder. Also preserve existing user `localStorage` keys (`composehub:progress`, `composehub:bookmarks`, `composehub:home-expanded`, `composehub:sidebar-expanded`, `droidhub:active-subject`).
3. **Reuse Existing Design & Learning Pattern**: Follow the exact theme tokens (`var(--color-*)`), typography, card layouts, `SubjectCurriculumPage` UX, and Compose/Kotlin MDX lesson format.
4. **Deep Internet Research & A-to-Z Student Clarity**: Research official docs, AOSP/library internals, and top Senior Android interview questions before writing. Make every concept easy to understand, easy to remember (analogies + Memory Hooks), and easy to explain aloud (30-Second Interview Answers).
5. **Update Memory & Verify Before Finishing**: Record every change in `.agents/memory/MEMORY.md`, run `verify_topics.mjs`, `npm run lint`, `npm run build`, ensure `npm run dev` is serving cleanly, and verify in the browser.
6. **Commit & Push After Adding One Topic**: Once verification passes for the newly added subject/topic, stage changes, create a **new commit** (never `git commit --amend`), and push to the remote (`git push`), verifying that no unrelated or existing topic files were altered.

---

## Step 1: Read Memory & Inspect Existing Wiring

1. Read `.agents/memory/MEMORY.md` and check `git status --short` so you understand current subjects and any pending work.
2. Review [references/wiring-checklist.md](./references/wiring-checklist.md) and inspect `src/utils/subjects.ts` to check whether the requested topic already exists as a `'coming-soon'` entry in `SUBJECTS` or needs a new entry.

---

## Step 2: Deep Internet Research & A-to-Z Curriculum Blueprint

Use `search_web` thoroughly before writing a single line of content:

1. **Official Documentation & Source Internals**: Search official Android Developers, Kotlin, Square/OkHttp/Retrofit, Dagger/Hilt, or SQLite/AOSP docs for exact class names, lifecycle methods, bytecode/compiler transforms, and recent version updates.
2. **A-to-Z Progression**: Map the topic from absolute fundamentals (`beginner`) → practical production patterns (`intermediate`) → internal mechanics & edge cases (`advanced`) → interview mastery capstone (`advanced` cheat sheet + tricky snippets).
3. **Most Asked Interview Questions**: Search recent Junior, Mid, and Senior/Staff Android interview questions on the subject (failure modes, memory leaks, threading/locking traps, performance trade-offs, "how does X work internally?").
4. **Module & Slug Plan**:
   - Design 6–15 ordered modules (`<subject>-<area>`, e.g., `dagger-fundamentals`, `dagger-scoping`, `dagger-internals`) and comprehensive lessons covering the subject end to end.
   - Ensure every module slug and lesson slug is **globally unique** across all `src/content/*/` folders (prefix lesson slugs cleanly with the subject name, e.g., `dagger-components-modules`, `okhttp-interceptor-chain`).

---

## Step 3: Wire the Subject into DroidHub

Follow [references/wiring-checklist.md](./references/wiring-checklist.md) step by step:

1. **`src/utils/subjects.ts`**: Add the subject slug to `ActiveSubjectSlug` and promote its `SUBJECTS` entry to `status: 'ready'` (or add a new `'ready'` entry) with `route: '/subjects/<slug>'`, `startSlug`, `startButtonLabel`, `badge`, `subtitle`, `description`, and `highlights`.
2. **`src/utils/content.ts`**: Add `<subject>ModuleOrder`, register all new module labels in `moduleLabels`, and update `getModuleOrder(subject)` and `getAllModuleOrder()`.
3. **`src/utils/modules.ts`**: Add an eager `import.meta.glob('../content/<subject-dir>/**/*.mdx', { eager: true })` and wire it into `getModulesBySubject` and `getAllSubjectModules`.
4. **Pages & UI**:
   - Update `src/pages/SubjectCurriculumPage.tsx` (hero title, badge icon, and fallback metadata).
   - Update `src/pages/HomePage.tsx` (`SubjectIcon` mapping if adding a brand-new subject slug).
   - Check `src/components/Sidebar.tsx` Subject Switcher: when more than 2 subjects are `'ready'`, ensure the switcher scales cleanly (e.g., responsive multi-column pill grid or compact `<select>` + pills) without clipping or overflowing.
   - Add an optional short route redirect in `src/App.tsx` (e.g. `/<subject>` → `/subjects/<subject>`).
   - Add new subject acronyms/abbreviations to `ABBREVIATIONS` in `src/utils/ttsTextProcessor.ts` (e.g., `CPS`, `WAL`, `PKCE`, `JWT`, `TLS`, `ANR`, `DI`, `SPI`, `LRU`) so audio narration reads them naturally.

---

## Step 4: Build Interactive Diagrams & Author Lessons

1. **Interactive Diagram Component**:
   - Create `src/components/tutorial/<Subject>Diagram.tsx` (matching the CSS variable styling and interactivity of `ComposeDiagram.tsx` and `KotlinDiagram.tsx`) for the subject's core mental models (e.g., interceptor chain, Dagger graph, CPS state machine, ViewModelStore survival across rotation).
   - Register `<SubjectDiagram />` in `mdxComponents` inside `src/pages/TopicPage.tsx`.
2. **Author MDX Lessons under `src/content/<subject-dir>/<module-slug>/<lesson-slug>.mdx`**:
   - Follow [references/lesson-template.md](./references/lesson-template.md) for every single lesson.
   - Ensure every lesson teaches from first principles (plain-English mental model + real-world analogy), includes `❌ Bad` vs `✅ Good` code, a realistic Android / Lenskart-style production scenario, `<Callout type="memory">` + `<Callout type="interview">` scripts, `Common mistakes`, `Performance & internals`, tiered `Interview Q&A`, `Deep dive`, `Quick revision`, `Try It Yourself`, interactive `<QuickCheck />`, and `References`.
   - **Important MDX v3 Safety**: Never put `\"` inside JSX string attributes (`question="...\"..."`)—use `question={'... "..." ...'}` instead! Wrap generic types (`Flow<T>`, `CallAdapter<R, T>`) and `{ }` in backticks or code blocks.

---

## Step 5: Verify Integrity, Lint, Build, Dev Server & UI

1. **Verify Existing Content Untouched & Check MDX Metadata Integrity**:
   ```bash
   git status --short src/content/modules src/content/kotlin
   node .agents/skills/create-droidhub-topic/scripts/verify_topics.mjs
   ```
   Confirm zero modifications to existing subject folders, zero duplicate slugs, zero module mismatches, zero broken prerequisites/related links, and zero escaped `\"` JSX attributes.
2. **Lint & Production Build**:
   ```bash
   npm run lint
   npm run build
   ```
   Both must pass with **0 errors**.
3. **Ensure Dev Server & Browser Verification**:
   - Confirm `npm run dev` is running at `http://localhost:5173/`.
   - Use the `browser` subagent to check `/` (Home Hub active card moved from Coming Soon to Active), `/#/subjects/<subject>`, at least one new lesson with its interactive diagram + `<QuickCheck />`, and confirm `/#/subjects/jetpack-compose` and `/#/subjects/kotlin` still render properly with zero console/page errors.

---

## Step 6: Update Memory, Commit & Push

1. **Update Memory**: Append a concise entry to `.agents/memory/MEMORY.md` documenting the new subject, modules/lessons count, created/modified files, and build/verification results.
2. **Verify Diff Before Committing**: Run `git status` and `git diff --stat` to confirm **no existing subject files were modified** and only the new subject, wiring, and memory files are included.
3. **Create a New Commit & Push** (never amend previous commits):
   ```bash
   git add -A
   git commit -m "feat(<subject>): add <Subject Title> curriculum and interactive lessons"
   git push
   ```
   Confirm `git status` is clean after pushing.
