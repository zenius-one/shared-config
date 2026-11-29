# Shared Config Instructions

This repository follows the AI Operating System contained in the `.ai` directory.

## Source of Truth

Always consult:

1. Plan: `.ai/planner/`
2. Repository Rules: `.ai/rules/`
3. Architecture: `.ai/architecture/`
4. References to common use-cases: `.ai/references/`
5. Skills: `.ai/skills/`

Do not duplicate guidance contained there.

## Workflow

1. Read `.ai/planner/README.md` and determine the task type.
2. Follow applicable rules and the architecture.
3. Reuse existing configs; change a shared config once, here, never per consuming repo.
4. Execute the appropriate skill.
5. Validate: `pnpm format:check && pnpm lint && pnpm check-types && pnpm build`.

## Priority

When instructions conflict: user instructions, repository rules, architecture, references, skills, conventions.

## Philosophy

- One source of truth: configs live here and are consumed everywhere else.
- Every published change is a changeset; config changes ripple to every consumer, so version them honestly.
- Keep configs unopinionated about product code (no repo-specific names, paths or scopes).
