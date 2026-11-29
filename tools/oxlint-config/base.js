import { defineConfig } from 'oxlint';

/**
 * A shared oxlint configuration for the repository.
 *
 * @type {import("oxlint").OxlintConfig}
 * */
export const config = defineConfig({
  plugins: ['typescript', 'unicorn', 'oxc'],
  categories: {
    // Mirrors the old `eslint-plugin-only-warn` setup: nothing should
    // fail a build, everything just surfaces as a warning.
    correctness: 'warn',
  },
  ignorePatterns: ['dist/**'],
});
