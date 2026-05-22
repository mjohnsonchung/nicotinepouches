import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const config = [
  // Next.js recommended rules + TypeScript
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      // No any — ever. No exceptions without a comment explaining why.
      '@typescript-eslint/no-explicit-any': 'error',
      // Unused vars are bugs. Prefix with _ to intentionally ignore.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      // Consistent type imports (tree-shaking friendly)
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      // No non-null assertion — use proper narrowing
      '@typescript-eslint/no-non-null-assertion': 'warn',
      // Enforce import ordering (groups: external, internal, relative)
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
  },
  {
    // Relax rules in seed scripts — they're Node tooling, not production
    files: ['scripts/**/*.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      'no-console': 'off',
    },
  },
];

export default config;
