import { defineConfig } from 'oxlint';

import { config as baseConfig } from './base.js';

/**
 * A custom oxlint configuration for libraries that use React.
 *
 * @type {import("oxlint").OxlintConfig}
 * */
export const config = defineConfig({
  extends: [baseConfig],
  plugins: ['react', 'react-perf'],
  categories: {
    correctness: 'warn',
  },
  rules: {
    // React scope no longer necessary with new JSX transform.
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'typescript/no-explicit-any': 'off',
  },
  env: {
    browser: true,
  },
});
