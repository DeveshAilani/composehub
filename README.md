# ComposeHub — Android Jetpack Compose Knowledge Base

A comprehensive, visual, and practical Jetpack Compose learning and interview-preparation platform—from beginner fundamentals to Compose runtime internals, architecture, and real-world Lenskart e-commerce scenarios.

**Live Site:** [deveshailani.github.io/composehub](https://deveshailani.github.io/composehub/)

---

## Important Links

- **[NeetCode 150](https://neetcode.io/practice/practice/neetcode150)**
- **[Outcome School Curriculum topic list](https://outcomeschool.com/program/android)**
- **[Amit Shekhar Interview Q&A](https://github.com/amitshekhariitbhu/android-interview-questions)**
- **[DSA by Chintan](https://chintanprajapati-android.github.io/visualalgo-live/)**
- **[LRU cache](https://leetcode.com/problems/lru-cache/description/)**
- **[Outcome School Android Program](https://docs.google.com/document/d/14UdD7Gd1j3no583ALx2t2Ggt3G_CECYhenLE-m-bkzA/edit?tab=t.0#heading=h.l5j5153iomkv)**

---

## Features

- **36 In-Depth MDX Lessons across 18 Modules** — ordered from beginner fundamentals (setup, UI elements, forms, Material 3, Scaffold) through MVVM/MVI, networking/Room, compiler stability, slot table internals, testing, and a Lenskart capstone project.
- **Interactive Visual Learning** — animated 3-phase pipeline diagrams, modifier order toggles, NavController back-stack simulator, animation curves playground, interactive Lenskart Android phone previews, and quick concept checks.
- **Instant Fuzzy Search (`⌘K`)** — search across lesson titles, content excerpts, and tags with [Fuse.js](https://www.fusejs.io/).
- **Progress & Bookmark Tracking** — mark lessons complete, save bookmarks, and monitor module-level completion (persisted in `localStorage`).
- **Reading Experience** — sticky reading progress bar, auto-generated Table of Contents, syntax-highlighted code blocks with copy button, and built-in Web Speech audio narration (*Listen*).
- **Responsive Dark & Light Themes** — persistent curriculum sidebar on desktop, slide-out drawer and bottom tab bar on mobile.

---

## Curriculum Overview

| # | Module | Topics |
|---|--------|--------|
| 01 | **Compose Fundamentals** | Compose Basics, Setup & `@Preview` Workflow |
| 02 | **UI Elements & Forms** | Core UI Elements, User Input & Forms |
| 03 | **Layouts & Scaffold** | `Column`/`Row`/`Box` & `Scaffold`, Custom Layouts & Constraints |
| 04 | **Material Design & Theming** | Material 3 `ColorScheme`, `Typography`, `Shapes` & Dark Mode |
| 05 | **State Management** | `remember` & `mutableStateOf`, `rememberSaveable`, `rememberCoroutineScope` & `rememberUpdatedState` |
| 06 | **Composition & Recomposition** | Recomposition, Skipability & Strong Skipping |
| 07 | **Lazy Lists & Grids** | `LazyColumn`, `LazyRow` & `LazyVerticalGrid` |
| 08 | **Side Effects & Lifecycle** | `LaunchedEffect`, `DisposableEffect`, `SideEffect` |
| 09 | **Navigation & Architecture** | Navigation, MVVM & `ViewModel`, MVI / UDF, Repository & DI |
| 10 | **Coroutines & Flow** | Coroutines & Flow Integration, Error Handling |
| 11 | **Networking & Data Persistence** | Retrofit & Coil Images, Room Database & DataStore |
| 12 | **Animations & Gestures** | Animations & Gestures, `Animatable` |
| 13 | **Modifier Internals** | Modifier Chain & `Modifier.Node` Internals |
| 14 | **Runtime Internals** | Positional Memoization, Snapshot System / Applier / Composer, `CompositionLocal` |
| 15 | **Compiler & Stability** | Stability Inference, Strong Skipping & IR |
| 16 | **Performance Optimization** | Recomposition Tuning & Baseline Profiles |
| 17 | **Testing & Accessibility** | Compose UI Testing & Accessibility, Screenshot Testing |
| 18 | **Real-World Projects & Interview Prep** | Compose Migration, Process Death Restoration, Large-Scale Architecture, Advanced Scenarios, Lenskart Capstone Project |

---

## Tech Stack

- **Framework:** React 19, TypeScript, Vite 8
- **Routing:** `react-router-dom` (`HashRouter` for static/GitHub Pages hosting)
- **Content:** `@mdx-js/rollup`, `@mdx-js/react`, `remark-gfm`
- **Styling & Icons:** Tailwind CSS v4, `lucide-react`
- **Search:** `fuse.js`
- **Linting:** `oxlint`

---

## Local Development

### Prerequisites
- Node.js `^20.19.0 || >=22.12.0`
- npm

### Setup & Commands

```sh
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview

# Run linter
npm run lint
```

---

## Deployment

The repository is configured for **GitHub Pages** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Every push to `main` runs `npm ci` and `npm run build`, then deploys `dist/` using `actions/deploy-pages@v4`.
2. In your GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

To deploy `dist/` manually from your machine instead:

```sh
npm run build
npx gh-pages -d dist
```

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── public/                        # Static icons & favicon
├── src/
│   ├── components/                # Header, Sidebar, SearchModal, CodeBlock, ToC, AuthorLink, tutorial visuals
│   ├── content/modules/           # 18 module folders containing 36 .mdx lessons
│   ├── contexts/                  # Theme, Progress, Bookmark, and Layout state
│   ├── hooks/                     # Search, reading progress, clipboard, TTS, mobile sidebar
│   ├── layouts/                   # Shared RootLayout with global header & footer
│   ├── pages/                     # HomePage, TopicPage, BookmarksPage, ProgressPage
│   └── utils/                     # Module loader, topic metadata, search indexing
└── vite.config.ts                 # Vite + MDX config (base: './')
```

---

## Author

**Devesh Ailani** — [LinkedIn](https://www.linkedin.com/in/devesh.ailani) · [GitHub](https://github.com/DeveshAilani)
