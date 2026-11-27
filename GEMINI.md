# Project Rules & Workflow Preferences

## 1. Persistent Task Memory
- **Always read memory first**: Before starting any task or making changes, read `.agents/memory/MEMORY.md` to use context from previous tasks.
- **Always create/update memory**: For every task completed, record a concise entry in `.agents/memory/MEMORY.md` covering the goal, files modified/created, key decisions, and any pending follow-ups.

## 2. Do Not Build Automatically
- **Never run project builds** (e.g., `npm run build`, `vite build`, `tsc -b`, or similar build/bundle commands) unless the user explicitly asks to build the project.

## 3. Git Commit & Push Behavior
- **Never push code or deploy automatically** (e.g., `git push` or deployment commands) unless the user explicitly asks to push it.
- **Always add a new commit and push when asked to "commit & push"**: When the user asks to commit & push, always create a new commit (do not amend previous commits) and then push to the remote.
