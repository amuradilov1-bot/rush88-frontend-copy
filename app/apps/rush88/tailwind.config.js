/* eslint-disable @typescript-eslint/no-var-requires */
const { createGlobPatternsForDependencies } = require('@nx/next/tailwind');
const { join } = require('path');

const uiPreset = require('../../libs/ui/tailwind.preset.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [uiPreset],
  content: [
    join(
      __dirname,
      '{src,pages,components,app}/**/*!(*.stories|*.spec).{ts,tsx}',
    ),
    ...createGlobPatternsForDependencies(__dirname),
  ],
};
