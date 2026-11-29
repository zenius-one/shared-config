---
id: add-config
name: Add Config
description: Add a new shared config package under tools/.
requires:
  rules:
    - configs
produces:
  - New package, README, changeset
---

# Workflow

1. Create `tools/<name>/` with `package.json` modelled on `tools/oxlint-config/package.json`
   (name `@zenius-one/<name>`, `files`, `exports`, `check-types`, `publishConfig`).
2. Add the config files and a README with usage.
3. Add `@zenius-one/<name>: workspace:*` to the root `devDependencies` if this repo can consume it.
4. Run `pnpm install`, then validate (`pnpm format:check && pnpm lint && pnpm check-types && pnpm build`).
5. `pnpm changeset` (minor). Add the package to the tables in `README.md` and `.github/README.md`.
