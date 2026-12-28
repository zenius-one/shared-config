---
'@zenius-one/oxlint-config': patch
---

Removed `react/prop-types` from the `react-internal` and `next-js` presets. Oxlint has no such rule and refused to load a config that named it, even as `'off'`.

Consumers: name your config `oxlint.config.ts`. Oxlint does not discover `oxlint.config.js`, so a preset extended there was never applied, and new warnings can appear once it is.
