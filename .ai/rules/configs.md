---
name: configs
description: Rules for the shared config packages
domain: tooling
---

# Config Rules

- Configs are product-agnostic: no `zircon`, `nexthis` or app names, paths or scopes. Use `@zenius-one/*`.
- Entry points are a public API. Renaming or removing an `exports` entry, a tsconfig file, or an oxlint preset
  export is a **major** changeset.
- Tightening rules (new lint rules, stricter compiler options, new Prettier options that reformat code) is
  **minor** at least and called out in the changeset, because it changes consumers' CI results.
- Loosening, fixes and docs are **patch**.
- Peer dependencies: `oxlint-config` peers `oxlint`; `prettier-config` peers `prettier` and its plugins. Keep
  `peerDependencies` and `devDependencies` ranges aligned (`pnpm sync`).
- Every package ships only what consumers import (`files`), has a README with usage, and is
  `publishConfig.registry = https://npm.pkg.github.com`, `access: restricted`.
- Every package has a `check-types` script that fails on a broken config file.
