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
