# Project Rules & Workflow Preferences

## 1. Persistent Task Memory
- **Always read memory first**: Before starting any task or making changes, read `.agents/memory/MEMORY.md` to use context from previous tasks.
- **Always create/update memory**: For every task completed, record a concise entry in `.agents/memory/MEMORY.md` covering the goal, files modified/created, key decisions, and any pending follow-ups.

## 2. Always Build & Run at the End
- **Always build and run**: At the end of any task that modifies code, run `npm run build` to verify the production build and ensure the dev server (`npm run dev`) is running.

## 3. Git Commit & Push Behavior
- **Never push code or deploy automatically** (e.g., `git push` or deployment commands) unless the user explicitly asks to push it.
- **Always add a new commit and push when asked to "commit & push"**: When the user asks to commit & push, always create a new commit (do not amend previous commits) and then push to the remote.
- **Always commit with project author & committer identity**: For every commit in this project, always use Name `Devesh Ailani` and Email `devesh.ailani@gmail.com` for both Author and Committer (ensuring repo-local `git config user.name` / `user.email` remain set to `Devesh Ailani` / `devesh.ailani@gmail.com`).
