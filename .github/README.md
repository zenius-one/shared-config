# `.github/` — CI/CD reference

## Workflows

| Workflow                         | Trigger                     | What it does                                                           |
| -------------------------------- | --------------------------- | ---------------------------------------------------------------------- |
| `workflows/ci.yml`               | PRs, push to `main`         | `format:check`, `lint`, `check-types`, `build`                         |
| `workflows/changeset-checks.yml` | PRs touching `tools/**`     | Fails if a touched package has no changeset                            |
| `workflows/release.yml`          | Push to `main` (`tools/**`) | `changeset version`, commit bump to `main`, publish to GitHub Packages |

## Releasing

1. In your PR run `pnpm changeset`, pick the affected package(s) and bump level, commit the generated file.
2. Merge to `main`. `release.yml` consumes the changesets, commits `chore(release): version packages` to `main`
   and publishes the bumped packages to `https://npm.pkg.github.com` (scope `@zenius-one`).

The bump is pushed directly to `main`, so branch protection must allow the Actions bot to push.

Published: `@zenius-one/typescript-config`, `@zenius-one/oxlint-config`, `@zenius-one/prettier-config`. Only the
root is listed under `ignore` in `.changeset/config.json`.

## Prompts

`prompts/*.prompt.md` are reusable Copilot agent prompts. Claude Code equivalents live in `.claude/skills/`.
