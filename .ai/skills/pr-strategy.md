---
id: pr-strategy
name: PR Strategy
description: Raise a PR that links an issue and carries changesets.
produces:
  - GitHub issue, branch, PR
---

# Workflow

1. Open an issue from the matching template (feature, enhancement, fix).
2. Branch from `main`: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`.
3. Commit via `commit-strategy`.
4. Open the PR from `.github/PULL_REQUEST_TEMPLATE.md` with `Closes #<issue>`.
5. CI must pass: lint, check-types, build, format check, changeset check.
