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
