---
id: commit-strategy
name: Commit Strategy
description: Split changes into commits so every commit passes validation.
produces:
  - Ordered, independently valid commits
---

# Order

1. `tools/*` (one package per commit where practical)
2. Docs, `.ai`, `.github`

Run `pnpm format:check && pnpm lint && pnpm check-types && pnpm build` before each commit. Use conventional commits
scoped to the package (`feat(prettier-config): ...`, `fix(typescript-config): ...`, `chore: ...`). Include the
`.changeset/*.md` in the commit for the package it versions. Never commit directly to `main`; confirm the branch
before every commit.
