import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import { FlatCompat } from '@eslint/eslintrc';
import i18next from 'eslint-plugin-i18next';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import baseConfig from '../../eslint.config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...baseConfig,
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
  ...compat.config({
    extends: ['plugin:prettier/recommended'],

    rules: {
      'import/order': 'off',
      'import/no-cycle': [
        'error',
        {
          maxDepth: 10,
          ignoreExternal: true,
        },
      ],
      '@typescript-eslint/no-shadow': 'error',
      'import/no-relative-packages': 'error',
      'import/no-self-import': 'error',
    },
  }),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
    ],
  },
  i18next.configs['flat/recommended'],
  {
    rules: {
      'i18next/no-literal-string': ['error'],
    },
  },
  {
    files: ['**/fixtures/*.ts'],
    rules: {
      'react-hooks/rules-of-hooks': 'off',
    },
  },
  {
    files: [
      '**/*.config.js',
      '**/*.config.cjs',
      '**/*.config.cts',
      '**/postcss.config.js',
      '**/*.config.mjs',
    ],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      'import/no-relative-packages': 'off',
    },
  },
  {
    files: ['**/scripts/*.js'],
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
    },
  },
];

export default eslintConfig;
