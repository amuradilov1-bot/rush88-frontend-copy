/* eslint-disable @typescript-eslint/no-var-requires */
const { createGlobPatternsForDependencies } = require('@nx/next/tailwind');
const { join } = require('path');

const uiConfig = require('../../libs/ui/tailwind.config.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    join(
      __dirname,
      '{src,pages,components,app}/**/*!(*.stories|*.spec).{ts,tsx}',
    ),
    ...createGlobPatternsForDependencies(__dirname),
  ],
  plugins: [...(uiConfig.plugins || [])],
};
