# Shared Config

Centralised tooling configuration for Zenius repositories (zircon-ui, iam-360, nexthis, ...), so it is defined once
instead of copied into every repo. pnpm + Turborepo monorepo, released with Changesets to GitHub Packages.

| Path                      | Package                         | Purpose                |
| ------------------------- | ------------------------------- | ---------------------- |
| `tools/typescript-config` | `@zenius-one/typescript-config` | Shared tsconfig bases  |
| `tools/oxlint-config`     | `@zenius-one/oxlint-config`     | Shared oxlint config   |
| `tools/prettier-config`   | `@zenius-one/prettier-config`   | Shared Prettier config |

## Consuming

Add to the consumer's `.npmrc`:

```
@zenius-one:registry=https://npm.pkg.github.com
```

```bash
pnpm add -D @zenius-one/typescript-config @zenius-one/oxlint-config @zenius-one/prettier-config
```

Then follow each package's README (`tools/*/README.md`).

### Migrating from the per-repo copies

| Old package                                                                                             | New package                     |
| ------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `@zenius-one/zircon-typescript-config`, `@zenius-one/nexthis-typescript-config`                         | `@zenius-one/typescript-config` |
| `@zenius-one/zircon-oxlint-config`, `@zenius-one/nexthis-oxlint-config`                                 | `@zenius-one/oxlint-config`     |
| `@zenius-one/zircon-prettier-config`, `@zenius-one/nexthis-prettier-config`, `@nexthis/prettier-config` | `@zenius-one/prettier-config`   |

Entry points are unchanged (`/base`, `/react-internal`, `/next-js`, `/nextjs.json`, ...). The Prettier import
group is now `@zenius-one/*` (previously a per-product scope); `tailwindFunctions` (`cn`, `cva`, `clsx`, `twMerge`)
is always set.

## Development

```bash
pnpm install
pnpm format:check && pnpm lint && pnpm check-types && pnpm build
pnpm changeset      # required for every change under tools/
```

Requires Node 24+ and pnpm. See `.github/README.md` for releases.
