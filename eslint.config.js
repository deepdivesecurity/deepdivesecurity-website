import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  // --------------------------------------------------
  // Global ignores
  // --------------------------------------------------
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      '.astro/**',
      '.vercel/**',
      '.netlify/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },

  // --------------------------------------------------
  // JavaScript recommended rules
  // --------------------------------------------------
  js.configs.recommended,

  // --------------------------------------------------
  // TypeScript recommended rules
  // --------------------------------------------------
  ...tseslint.configs.recommended,

  // --------------------------------------------------
  // Astro recommended rules
  // --------------------------------------------------
  ...astro.configs.recommended,

  // --------------------------------------------------
  // JavaScript and TypeScript environment
  // --------------------------------------------------
  {
    files: ['**/*.{js,mjs,cjs,ts,tsx}'],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },

  // --------------------------------------------------
  // Astro component rules
  // --------------------------------------------------
  {
    files: ['**/*.astro'],

    rules: {
      'astro/no-set-html-directive': 'error',
      'astro/no-conflict-set-directives': 'error',
      'astro/no-unused-define-vars-in-style': 'error',
    },
  },

  // --------------------------------------------------
  // General code quality rules
  // --------------------------------------------------
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
      'no-alert': 'error',
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      'prefer-const': 'error',
    },
  },

  // --------------------------------------------------
  // TypeScript-specific rules
  // --------------------------------------------------
  {
    files: ['**/*.{ts,tsx}'],

    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },

  // --------------------------------------------------
  // Test files can use console output
  // --------------------------------------------------
  {
    files: [
      '**/*.test.{js,ts,tsx}',
      '**/*.spec.{js,ts,tsx}',
      'tests/**/*.{js,ts,tsx}',
      'e2e/**/*.{js,ts,tsx}',
    ],

    rules: {
      'no-console': 'off',
    },
  },

  // --------------------------------------------------
  // Prettier compatibility (must remain last)
  // --------------------------------------------------
  eslintConfigPrettier,
];
