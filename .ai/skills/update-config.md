---
id: update-config
name: Update Config
description: Change an existing shared config safely.
requires:
  rules:
    - configs
produces:
  - Config change, README update, changeset
---

# Workflow

1. Edit the file under `tools/<package>/`. If the change comes from a consumer repo, make it once here.
2. Update the package README if usage, entry points or limitations change.
3. Run `pnpm format:check && pnpm lint && pnpm check-types && pnpm build`.
4. `pnpm changeset`: pick the bump per `rules/configs.md` and name the effect on consumers.
