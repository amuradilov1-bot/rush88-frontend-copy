import baseConfig from '../../eslint.config.mjs';

const config = [
  ...baseConfig,
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {},
  },
];

export default config;
