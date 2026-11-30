# DroidHub MDX Lesson Template & Authoring Standard

Use this exact structure for every `.mdx` lesson created under `src/content/<subject-dir>/<module-slug>/<lesson-slug>.mdx`.

## 1. Required Metadata Block

```mdx
export const meta = {
  slug: '<subject>-<topic-slug>', // MUST be globally unique across all subjects!
  title: 'Clear, Scannable Lesson Title',
  module: '<module-slug>',          // MUST match parent folder & moduleOrder entry
  difficulty: 'beginner',           // 'beginner' | 'intermediate' | 'advanced'
  estimatedMinutes: 9,
  tags: ['tag1', 'tag2', 'internals', 'interview'],
  prerequisites: ['<prior-slug>'],  // Must reference existing valid slugs (or [])
  related: ['<related-slug>'],      // Must reference existing valid slugs
  interviewCount: 8,
  order: 1,                         // Controls order inside module (1, 2, 3...)
}
```

## 2. Full Lesson Skeleton

```mdx
# Full Lesson Title

## Concept
Explain what this is in 2–4 crystal-clear sentences using plain English and an everyday mental model/analogy so a student immediately grasps the big picture.

<Callout type="memory" title="Memory Hook: Short Catchy Rule">
Give a memorable 1-line rule, acronym, or visual contrast that sticks in memory.
</Callout>

## Why
Explain the concrete engineering problem this solves (memory leaks, race conditions, boilerplate, ANRs, performance, testability) and what broke in older approaches.

## How it works
1. **Step 1**: Internal mechanism / compiler or runtime flow.
2. **Step 2**: Key classes, lifecycle hooks, or data structures involved.
3. **Step 3**: Edge cases or synchronization rules.

<SubjectDiagram
  type="diagram-variant-name"
  caption="Interactive diagram caption explaining what the student should toggle or inspect."
/>

## Code example
```kotlin
// ❌ Bad: common mistake or naive approach (with brief why comment)

// ✅ Good: clean, idiomatic, production-ready Kotlin / Android code
```

## Lenskart-inspired scenario
Describe a realistic e-commerce Android app scenario (product catalog, 3D try-on, prescription checkout, image upload, token refresh, offline wishlist) showing exactly how this topic works in production.

<Callout type="interview" title="30-Second Interview Answer: Topic Name">
"Write a natural, spoken 3–4 sentence verbal answer a candidate can say aloud in an interview—concise, accurate, and mentioning the key internal mechanism."
</Callout>

## Common mistakes
- **Mistake 1**: What goes wrong and how to fix it.
- **Mistake 2**: Subtle production trap or memory leak.
- **Mistake 3**: Misconception interviewers test.

## Performance & internals
- Explain heap allocations, threads/dispatchers, `.dex`/APK size, cache behavior, or complexity (`O(1)` vs `O(N)`).

## Interview Q&A

### Basic
**Q: Clear fundamental question?**
A: Crisp, accurate answer.

### Intermediate
**Q: Practical scenario or comparison question?**
A: Clear answer covering trade-offs.

### Advanced
**Q: Deep internals / bytecode / AOSP / edge-case question?**
A: Exact technical answer referencing real classes/methods.

### Scenario-based
**Q: "In production, users experience X..." How do you diagnose and fix it?**
A: Step-by-step engineering solution.

## Deep dive: Internal Mechanism / Source Trace
Show a simplified decompiled bytecode snippet, AOSP/library call flow, or step-by-step state trace so students understand *why* it works under the hood.

## Quick revision
- 4–6 punchy bullets summarizing the entire lesson for 60-second revision before an interview.

## Try It Yourself
Give one focused coding/refactoring exercise the student can try in Android Studio / Kotlin Playground.

<QuickCheck
  question={'Single concise question? (use JS string syntax if quotes appear inside!)'}
  options={[
    "Plausible distractor A",
    "Correct option B",
    "Plausible distractor C",
    "Plausible distractor D"
  ]}
  correctIndex={1}
  explanation={'Explain clearly why option B is right and why the common misconception is wrong.'}
/>

## References
- [Official Documentation](https://developer.android.com/...)
- [Source / Library Docs](https://...)
```

## 3. MDX v3 Syntax Gotchas (Avoid Build Failures!)

- **NEVER escape quotes inside double-quoted JSX attributes**:
  - Bad: `question="What does \"foo\" return?"` → **breaks `@mdx-js/rollup`**!
  - Good: `question={'What does "foo" return?'}`
- **Escape `<` and `{` outside code fences / inline code**:
  - Wrap generic types in backticks: `` `Flow<List<Product>>` ``, `` `Continuation<T>` ``, `` `CallAdapter<R, T>` ``.
  - Inside raw Markdown tables or headings if not in backticks, write `&lt;` instead of `<`.
- **Keep `interviewCount` accurate**: Match the count of Q&As in `## Interview Q&A`.
- **Keep `estimatedMinutes` realistic**: Usually 8–12 minutes (12–15 for capstones/cheat sheets).
