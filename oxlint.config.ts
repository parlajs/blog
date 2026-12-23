import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig, typescriptConfig],

  env: { node: true },

  ignorePatterns: ['dist', '.astro'],

  options: {
    // A rule on by default only warns, and a passing check is never read.
    denyWarnings: true,
  },
});
