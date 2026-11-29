# `@zenius-one/prettier-config`

Shared [Prettier](https://prettier.io) configuration: single quotes, 100 columns, sorted imports
(`@ianvs/prettier-plugin-sort-imports`) and sorted Tailwind classes (`prettier-plugin-tailwindcss`).
Import groups: React, Next, third party, `@zenius-one/*`, `~/`, relative.

Install the config and its peers (`prettier`, `@ianvs/prettier-plugin-sort-imports`, `prettier-plugin-tailwindcss`),
then add `prettier.config.mjs`:

```js
import base from '@zenius-one/prettier-config';

export default base;
```

Extend by spreading, e.g. `tailwindStylesheet` for Tailwind v4:

```js
export default { ...base, tailwindStylesheet: './src/styles/globals.css' };
```
