# DroidHub Multi-Subject Wiring Checklist

When promoting a `'coming-soon'` subject (or creating a new subject track) with slug `<subject-slug>` (e.g., `dagger`, `coroutines-internals`, `okhttp-retrofit-internals`) and content folder `src/content/<subject-dir>/`, update these exact files:

## 1. `src/utils/subjects.ts`
- Extend `ActiveSubjectSlug`:
  ```ts
  export type ActiveSubjectSlug = 'kotlin' | 'jetpack-compose' | '<subject-slug>'
  ```
- Update `isActiveSubjectSlug(slug?: string)` to return `true` for `'<subject-slug>'`.
- Update the matching entry in `SUBJECTS` (or add a new one):
  - `status: 'ready'`
  - `route: '/subjects/<subject-slug>'`
  - `startSlug: '<first-lesson-slug>'`
  - `startButtonLabel: 'Start with <Subject> Basics'`
  - Keep `highlights` concise (4 short chips).

## 2. `src/utils/content.ts`
- Add `const <camelSubject>ModuleOrder = [ ... ]` listing every module folder under `src/content/<subject-dir>/` in Beginner → Senior order.
- Add human-readable titles for every new module slug in `moduleLabels`.
- Update `getModuleOrder(subject: ActiveSubjectSlug = 'jetpack-compose')` to return the new order array when `subject === '<subject-slug>'`.
- Include `...<camelSubject>ModuleOrder` in `getAllModuleOrder()`.

## 3. `src/utils/modules.ts`
- Add an eager Vite glob import:
  ```ts
  const <camelSubject>Glob = import.meta.glob('../content/<subject-dir>/**/*.mdx', { eager: true })
  ```
- Update `getModulesBySubject(subject: ActiveSubjectSlug)`:
  ```ts
  if (subject === '<subject-slug>') {
    return loadSubjectModules(<camelSubject>Glob, /<subject-dir>\/([^/]+)\/([^/]+)\.mdx$/, '<subject-slug>')
  }
  ```
- Include `...getModulesBySubject('<subject-slug>')` inside `getAllSubjectModules()`.

## 4. `src/pages/SubjectCurriculumPage.tsx`
- Import an appropriate `lucide-react` icon for the hero pill badge.
- Update `heroTitle` in `SubjectCurriculumContent` so `<subject-slug>` gets its full heading (e.g., `'Dagger 2 Dependency Injection & Internals'`).
- Remember: **Do not alter** the `'jetpack-compose'` or `'kotlin'` hero text or `localStorage` keys (`composehub:home-expanded` for Compose).

## 5. `src/components/Sidebar.tsx`
- Update the Subject Switcher icon rendering (don't default new subjects to Compose's `<Layers />` icon—share or map icons by `subj.slug`).
- When `ACTIVE_SUBJECTS.length > 2`, replace the fixed `grid-cols-2` Subject Switcher with a clean wrapping pill list, compact `<select>` dropdown, or horizontally scrollable pill strip so adding 3, 5, or 15 active tracks never wraps awkwardly or overflows the `288px` sidebar width.
- Preserve `composehub:sidebar-expanded` for `jetpack-compose` and `droidhub:sidebar-expanded:<subject>` for all other subjects.

## 6. `src/pages/HomePage.tsx` & `src/App.tsx`
- Ensure `SubjectIcon` in `HomePage.tsx` handles `<subject-slug>` cleanly.
- Optionally add a short route alias in `src/App.tsx`:
  ```tsx
  <Route path="/<subject-slug>" element={<Navigate to="/subjects/<subject-slug>" replace />} />
  ```

## 7. `src/pages/TopicPage.tsx` & Diagram Component
- Create `src/components/tutorial/<Subject>Diagram.tsx` (following `ComposeDiagram.tsx` / `KotlinDiagram.tsx` theme tokens).
- Import and register `<SubjectDiagram />` inside `mdxComponents` in `src/pages/TopicPage.tsx`.

## 8. `src/utils/ttsTextProcessor.ts`
- Add subject-specific uppercase acronyms/abbreviations to `ABBREVIATIONS` so Neural TTS pronounces them cleanly (e.g., `DI`, `CPS`, `WAL`, `SQLite` / `DDL`, `PKCE`, `JWT`, `TLS`, `OAuth`, `ANR`, `LRU`, `HTTP`).

## 9. `src/utils/search.ts`
- Bump `STORAGE_KEY` version (`droidhub:search-index:v4`, etc.) ONLY if you change `SearchIndexEntry` schema; note `getSearchIndex` automatically rebuilds whenever `index.topics.length !== expectedCount`.
