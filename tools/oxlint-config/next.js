import { defineConfig } from 'oxlint';

import { config as baseConfig } from './base.js';

/**
 * A custom oxlint configuration for libraries that use Next.js.
 *
 * @type {import("oxlint").OxlintConfig}
 * */
export const nextJsConfig = defineConfig({
  extends: [baseConfig],
  plugins: ['react', 'react-perf', 'nextjs'],
  categories: {
    correctness: 'warn',
  },
  rules: {
    // React scope no longer necessary with new JSX transform.
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
  },
  env: {
    browser: true,
  },
});
