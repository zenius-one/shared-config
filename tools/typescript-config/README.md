# `@zenius-one/typescript-config`

Shared tsconfig bases for Zenius repositories.

| File                 | Use for                                 |
| -------------------- | --------------------------------------- |
| `base.json`          | Any TypeScript package (NodeNext)       |
| `nextjs.json`        | Next.js apps (Bundler, `jsx: preserve`) |
| `react-library.json` | React libraries (Bundler, `react-jsx`)  |

```json
{
  "extends": "@zenius-one/typescript-config/react-library.json"
}
```
