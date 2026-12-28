# `@zenius-one/oxlint-config`

Shared [oxlint](https://oxc.rs/docs/guide/usage/linter.html) configuration. Requires `oxlint` as a peer.

## Usage

Add an `oxlint.config.ts` next to your package's `package.json`. The extension matters: oxlint does not discover
`oxlint.config.js`, and lints with its own defaults without saying so.

```ts
import { defineConfig } from 'oxlint';

import { config } from '@zenius-one/oxlint-config/react-internal';

export default defineConfig({ extends: [config] });
```

| Entry point       | Export         | Use for                |
| ----------------- | -------------- | ---------------------- |
| `/base`           | `config`       | Any TypeScript package |
| `/react-internal` | `config`       | React libraries        |
| `/next-js`        | `nextJsConfig` | Next.js apps           |

Then lint with `oxlint .`.

## Limitations

- No `eslint-plugin-turbo` equivalent (e.g. undeclared env vars).
- No type-aware linting; oxlint's `typescript` plugin is syntax-only. Type errors are caught by `check-types`.
- No `eslint-config-prettier` step is needed; oxlint enables no formatting rules.
- Every category is set to `"warn"` so nothing fails a build on its own.
