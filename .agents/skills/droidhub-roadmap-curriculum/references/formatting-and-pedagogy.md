# Formatting, Bold Restraint & Senior Pedagogy Standards

Follow this guide on every new or upgraded DroidHub lesson generated with `droidhub-roadmap-curriculum`.

---

## 1. Foundations Before Interview Questions (Mandatory Teaching Arc)

Every lesson MUST teach the mental model before asking or answering interview questions:

```text
1. export const meta = {
     ...,
     isImportant: true,                 // true iff interviewQuestions is non-empty
     interviewQuestions: ['Q1', 'Q2'],  // canonical IDs from docs/android-interview-topic-wise-guide.md
     interviewCount: 2,                 // matches interviewQuestions.length
     guideGroup: 'GROUP 01',
     guideTopic: '1.1',
   }
2. # Clean Lesson Title
3. ## Concept                 -> Plain-English 2-3 sentence summary + real-world analogy
4. <Callout type="memory">    -> Short 2-4 bullet mental anchor (easy to recall)
5. ## Why                     -> Real production problem solved (for 5–10 YOE engineers)
6. ## How it works            -> Step-by-step fundamentals -> intermediate -> internals (covering every guide subtopic)
7. <SubjectDiagram />         -> Interactive visual if explaining a complex mechanism
8. ## Code example            -> Realistic Kotlin/Android code
9. ## Common mistakes & Best practices -> Actionable engineering guardrails
10. ## Internals & performance -> Memory, bytecode, ART/binder/threading/complexity impact
11. ## Interview Q&A          -> ONLY if isImportant === true! Strictly mapped Guide Q#s with Simple, Mid & Complex examples each. Omit entirely when interviewQuestions is empty!
12. <Callout type="interview"> -> Crisp 30-second spoken answer script (for ★ lessons)
13. ## Quick revision         -> Short 4-5 bullet recap
14. <QuickCheck />            -> Interactive quiz testing true comprehension
15. ## References             -> Official verified URLs
```

### Strict Guide Question Scope & 3-Example Rule
- **Zero off-guide Q&As:** Remove any question under `## Interview Q&A` that is not mapped from `docs/android-interview-topic-wise-guide.md` (`Q1–Q127`, `MC-1..5`, `DSA-1..12`). Non-star foundational lessons (`interviewQuestions: []`) have `interviewCount: 0` and omit `## Interview Q&A`.
- **Three Examples Per Star (`★`) Question:** Under `## Interview Q&A`, every mapped question (`### Q#. Question Title`) MUST include:
  - Crisp, improved Senior/Lead answer (why, internals, failure modes, trade-offs) in easy English
  - **Simple Example:** minimal 4–12 line snippet illustrating the baseline concept
  - **Mid-Level Example:** practical Android UI / ViewModel / Repository / Network usage
  - **Complex / Production Example:** Senior/Lead edge case (concurrency race, process death, memory/bytecode, multi-SDK, or scaling pitfall)

### Content Preservation & Zero Unnecessary Repetition
- Before adding content to an existing topic, read the existing `.mdx` file completely.
- Keep strong explanations, valid `slug`s (so user progress/bookmarks never break), and clean diagrams intact.
- Do not repeat basic definitions verbatim across five lessons (for instance, once `val` vs `const val` is explained thoroughly in `kotlin-basics-variables`, later lessons simply reference it and focus on new depth).

---

## 2. Plain English & Senior/Lead (5–10 YOE) Rigor

- **Easy, Clear English:** Prefer short sentences and concrete verbs over academic phrasing. Explain every acronym (`CAS`, `WAL`, `CPS`, `PKCE`, `TLAB`) the first time it appears in a lesson.
- **What Makes an Answer Senior/Lead Level:**
  - Always explain the **why** and the **internals** (e.g., `StateFlow` uses CAS + `equals()`, `Retrofit` uses `Proxy.newProxyInstance`, `ViewModelStore` survives via `NonConfigurationInstances`).
  - Include **trade-offs** ("Use `WhileSubscribed(5_000)` over `Eagerly` so rotation survives without holding sensors in background").
  - Include **failure modes & edge cases** (`CancellationException` swallowed by `runCatching`, `SharedFlow` `tryEmit` returning `false` on `extraBufferCapacity = 0`, process death vs configuration change).
  - Verify API details via online documentation search so deprecated patterns (e.g., `AsyncTask`, `kapt` over `ksp`, `Enum.values()` over `Enum.entries`) are explicitly flagged as legacy.

---

## 3. Clean Formatting & Bold Restraint (Rule 4)

Over-bolding ruins scannability. Follow these exact rules:

- **Highlight only the 1–3 key words** a student must remember in any bullet or paragraph—never whole sentences!
- Do **not** stack bold + italics + ALL CAPS on routine labels (`⚠️ **CRITICAL HUGE WARNING TRAP:**` -> keep clean headings/prose).
- Limit inline code backticks cleanly to actual symbols (`StateFlow`, `flowOn`), filenames, types, and flags.

### Good vs Over-Highlighted Examples

❌ **Bad (Excessive bolding — visually exhausting):**
> **`StateFlow`** is a **hot reactive state holder** that **always requires an initial value**, keeps **replay = 1**, automatically performs **equality-based conflation using `equals()`**, and provides **thread-safe atomic CAS updates via `.update {}`** so you **never suffer lost concurrent updates** in your **`ViewModel`**.

✅ **Good (Clean, readable, targeted bolding):**
> `StateFlow` is a **hot state holder** that always holds a single latest value (`replay = 1`). It skips duplicate updates using `equals()` and supports thread-safe updates via **`.update {}` (CAS)**, preventing race conditions in concurrent ViewModels.

---

## 4. MDX v3 & Validator Safety Rules

1. Never place escaped quotes `\"` inside double-quoted JSX attributes:
   - ❌ `question="What is \"cold\" flow?"` (crashes `@mdx-js/rollup`)
   - ✅ `question={'What is "cold" flow?'}`
2. Always wrap Type/Generic expressions (`Flow<T>`, `List<String>`, `Continuation<T>`) and curly braces (`{ }`) in backticks or fenced code blocks unless they are valid HTML/JSX tags.
3. Never use raw `<=>` in MDX prose outside backticks (`a == b` ↔ `b == a` is safe; `<=>` triggers JSX parsing error).
4. Set `order` cleanly inside `export const meta = { ... }` with no duplicate `order` numbers inside the same module folder.
