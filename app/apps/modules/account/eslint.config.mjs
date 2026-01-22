import nextTypescript from 'eslint-config-next/typescript';
import nx from '@nx/eslint-plugin';
import baseConfig from '../../../eslint.config.mjs';

const config = [
  ...nextTypescript,
  ...baseConfig,
  ...nx.configs['flat/react-typescript'],
  {
    ignores: ['.next/**/*', '**/out-tsc', 'next-env.d.ts'],
  },
];

export default config;
