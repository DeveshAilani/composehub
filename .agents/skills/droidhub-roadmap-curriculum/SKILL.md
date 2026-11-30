---
name: droidhub-roadmap-curriculum
description: >-
  Use this skill whenever building, auditing, mapping, or upgrading DroidHub Android
  learning tracks from `docs/topics.txt`, `docs/doc-1.docx`, `docs/doc-2.docx`, and
  `docs/doc-3.docx`. Enforces 100% interview question mapping (Q1–Q127 plus Machine
  Coding and DSA sets with zero missed or duplicate questions), creates missing topics
  and subtopics following `topics.txt`, teaches step-by-step foundations before Q&As
  for 5–10 YOE Senior/Lead Android Developer interviews, verifies technical accuracy via
  online research, preserves useful existing content without repetition, and keeps
  formatting clean without excessive bolding.
---

# DroidHub Senior Android Roadmap & Interview Curriculum Builder

Follow this runbook whenever creating a new track or auditing/upgrading existing lessons across the 18-group roadmap in `docs/topics.txt` and the interview banks in `docs/doc-1.docx` (`Q1–Q70`), `docs/doc-2.docx` (`Q71–Q104` + Machine Coding + DSA), and `docs/doc-3.docx` (`Q105–Q127`).

**Target Audience:** Android Developers with **5–10 years of experience** preparing for **Senior Android Developer / Lead Android Developer** interviews.

## Core Mandates

1. **Map Every Interview Question (Zero Misses, Zero Duplicates)**
   - Consult [references/question-to-topic-map.md](./references/question-to-topic-map.md) for every group you work on.
   - Map every question from `doc-1.docx`, `doc-2.docx`, and `doc-3.docx` to its exact topic & subtopic.
   - Add detailed Senior/Lead answers to existing **Interview Q&A** sections rather than leaving orphan Q&As.
   - When a question's topic or subtopic does not exist yet (for example: AI for Android Developers `Q71–Q84`, or `Factory Method` / `State` / `Chain of Responsibility` under `5.2 Design Patterns`), create it cleanly matching `docs/topics.txt` hierarchy.
2. **Build Strong Learning Foundations Before Questions**
   - Never start a topic with raw Q&A lists or assume the student already knows terms.
   - Always teach core concepts, terminology, underlying mechanics, and mental models step by step (fundamentals → intermediate practice → internal working) **before** presenting Interview Q&As so students can answer follow-up questions independently.
   - Ensure the prose, diagrams, code examples, and Interview Q&As reinforce each other without filler.
3. **Review, Simplify, Research & Preserve Useful Work**
   - Write in clear, simple English that reads smoothly aloud.
   - Research authoritative official docs online (Kotlin, Android Developers, Jetpack, OkHttp/Retrofit, AOSP) to catch missing details or deprecated guidance.
   - Include runnable Kotlin/Android code examples, internals (bytecode, ART, ViewModelStore, Interceptor chain, Snapshot system), real-world production scenarios, best practices, and common mistakes.
   - **Preserve useful existing content and existing lesson slugs**, and avoid repeating the exact same definition across multiple lessons—link cleanly via `prerequisites` / `related` instead.
4. **Keep Formatting Clean (Avoid Excessive Bold/Highlighting)**
   - Follow [references/formatting-and-pedagogy.md](./references/formatting-and-pedagogy.md) strictly.
   - **Bold restraint:** Only bold the 1–3 critical keywords per bullet or short concept that students must remember. Never bold entire sentences or pack every line with `**bold**` callouts.

---

## Step 1: Read Memory & Extract Source Inputs

1. Read `.agents/memory/MEMORY.md` to review existing tracks, completed lessons, and conventions.
2. Check [references/roadmap-index.md](./references/roadmap-index.md) and locate your target Group(s) in `docs/topics.txt`.
3. Extract the exact source questions and model answers for your target group(s) using the bundled Python helper (works with Python 3 stdlib—no external dependencies):

```bash
# Inspect all Groups and question ranges
python3 .agents/skills/droidhub-roadmap-curriculum/scripts/extract_docx_questions.py --list

# Print exact subtopics for a Group from docs/topics.txt (e.g. GROUP 05)
python3 .agents/skills/droidhub-roadmap-curriculum/scripts/extract_docx_questions.py --topics 05

# Extract verbatim Q&A text for specific questions (e.g. Q31..Q37 or Q105..Q127)
python3 .agents/skills/droidhub-roadmap-curriculum/scripts/extract_docx_questions.py --questions Q105..Q127

# Extract Machine Coding (Group 12) or DSA Practice Sets (Group 13)
python3 .agents/skills/droidhub-roadmap-curriculum/scripts/extract_docx_questions.py --extra 12
```

---

## Step 2: Gap Analysis & Online Research

1. **Audit Existing Lessons (If Track Already Exists)**:
   - Read existing MDX lessons in `src/content/<subject>/` to see what concepts and Q&As are already strong.
   - Identify:
     - Missing topics/subtopics required by `docs/topics.txt`.
     - Unmapped `Q#` questions from [references/question-to-topic-map.md](./references/question-to-topic-map.md) missing from `## Interview Q&A`.
     - Dense prose, excessive bolding, or shallow explanations needing simplification or Senior/Lead depth.
     - Outdated APIs (verify via `search_web` against Kotlin 2.x, Android 14–16, Compose BOM, Room KMP, WorkManager, OkHttp/Retrofit updates).
2. **Plan Lesson Granularity**:
   - Group closely related bullets cleanly (8–15 min reads per lesson) while keeping every `Q#` mapped clearly to one canonical lesson so nothing is missed or duplicated across two lessons.

---

## Step 3: Author or Enhance Lessons + Visual Diagrams

1. Follow [references/formatting-and-pedagogy.md](./references/formatting-and-pedagogy.md) for section order, plain-English style, bold restraint, and MDX v3 JSX safety (`question={'...'}` when quotes appear, backticks around generics `<T>` and `{ }`).
2. For each mapped `Q#`:
   - Teach the underlying concept cleanly in `## Concept`, `## How it works`, `## Code example`, or `## Deep dive`.
   - Include a crisp, Senior/Lead interview answer (with production trade-offs, internals, and gotchas—not textbook one-liners) in `## Interview Q&A`.
   - Record which `Q#` IDs the lesson covers concisely in `tags` or cross-check against `question-to-topic-map.md` (without cluttering visible lesson headings with ugly `Q105` tracking IDs unless helpful).
3. If creating a brand-new subject track (`Dagger & Hilt`, `Android Internals`, `Room & Offline-First`, `System Design`, `AI for Android`, etc.), wire it cleanly following `.agents/skills/create-droidhub-topic/references/wiring-checklist.md` (and update `src/components/SubjectIcon.tsx`, `src/utils/subjects.ts`, `src/utils/content.ts`, `src/utils/modules.ts`, `src/utils/ttsTextProcessor.ts`, and interactive `<*Diagram />` components).

---

## Step 4: Verify Question Mapping, Formatting & Production Build

Run all four verification checks after writing or editing lessons:

```bash
# 1. Verify Q1..Q127 mapping integrity + formatting hygiene (bold restraint, structure, MDX v3)
node .agents/skills/droidhub-roadmap-curriculum/scripts/audit_question_mapping.mjs

# 2. Verify global DroidHub slugs, module parity, and cross-references
node .agents/skills/create-droidhub-topic/scripts/verify_topics.mjs

# 3. Lint & production build
npm run lint
npm run build
```

Then confirm the live dev server (`http://localhost:5173/`) renders updated curriculum cards, diagrams, `<QuickCheck />` components, and `0` console errors in the browser.

---

## Step 5: Update Memory & Handle Git Rules

1. Append a concise summary entry in `.agents/memory/MEMORY.md` documenting target group(s), mapped question IDs (`Q#`), files added/updated, and verification results.
2. **Git Rule**: Never run `git push` automatically unless the user explicitly asks to commit and push. When asked to commit & push, always create a new commit (never `--amend`) and push to remote.
