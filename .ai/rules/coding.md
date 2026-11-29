---
name: coding
description: Defines coding standards.
domain: general
---

# Coding Standards

- Config source is plain `.js` / `.mjs` / `.json`, formatted by the shared Prettier config.
- JSON configs keep the `$schema` and `display` fields.
- Named exports for oxlint presets, as already exposed; default export for Prettier.
- Follow existing package conventions; never modify generated code.
- This repo consumes its own configs; do not add repo-local lint or format overrides.
