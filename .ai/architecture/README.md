# Architecture

```mermaid
flowchart LR
  R[shared-config] -->|publishes| P[GitHub Packages @zenius-one]
  P --> Z[zircon-ui]
  P --> I[iam-360]
  P --> N[nexthis]
```

- Each package under `tools/*` is a standalone, published config: `@zenius-one/typescript-config`,
  `@zenius-one/oxlint-config`, `@zenius-one/prettier-config`. They do not depend on each other.
- The repo consumes its own packages via `workspace:*` (root `tsconfig.json`, `prettier.config.mjs`,
  `oxlint.config.js`), so every change is exercised by this repo's own lint and format checks.
- Consumers pin a version range and upgrade deliberately; this repo never edits consumers.
- Releases: Changesets, published to GitHub Packages (scope `@zenius-one`). Only `tools/*` are published.

## Stack

pnpm workspaces, Turborepo, oxlint, Prettier, TypeScript 7, Changesets.
