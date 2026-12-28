# @zenius-one/oxlint-config

## 0.1.3

### Patch Changes

- [#7](https://github.com/zenius-one/shared-config/pull/7) [`3bba4d7`](https://github.com/zenius-one/shared-config/commit/3bba4d77400fb6ceb16a6d47de28eeac4856a4b1) Thanks [@jayantasamaddar](https://github.com/jayantasamaddar)! - Removed `react/prop-types` from the `react-internal` and `next-js` presets. Oxlint has no such rule and refused to load a config that named it, even as `'off'`.
  
  Consumers: name your config `oxlint.config.ts`. Oxlint does not discover `oxlint.config.js`, so a preset extended there was never applied, and new warnings can appear once it is.

## 0.1.2

### Patch Changes

- [#5](https://github.com/zenius-one/shared-config/pull/5) [`1b630ef`](https://github.com/zenius-one/shared-config/commit/1b630ef590571d428b3c92ae44a16b9c65c880a5) Thanks [@jayantasamaddar](https://github.com/jayantasamaddar)! - Ship type declarations for every entry point so TypeScript consumers no longer hit TS7016 when importing the config.

## 0.1.1

### Patch Changes

- [#3](https://github.com/zenius-one/shared-config/pull/3) [`ebdae3f`](https://github.com/zenius-one/shared-config/commit/ebdae3f4d585f00e90048c5d582b5960df99e7bd) Thanks [@jayantasamaddar](https://github.com/jayantasamaddar)! - Declare the MIT license in package metadata so it matches the published `LICENSE` file.

## 0.1.0

### Minor Changes

- [#2](https://github.com/zenius-one/shared-config/pull/2) [`e7ef7cf`](https://github.com/zenius-one/shared-config/commit/e7ef7cf5cc83fe8ef9c395a106c8990c4aa0d6ea) Thanks [@jayantasamaddar](https://github.com/jayantasamaddar)! - Initial release. Centralises the TypeScript, oxlint and Prettier configs previously copied across zircon-ui, iam-360 and nexthis.
