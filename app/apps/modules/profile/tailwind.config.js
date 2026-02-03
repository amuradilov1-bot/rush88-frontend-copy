/* eslint-disable @typescript-eslint/no-var-requires */
const { join } = require('path');

const uiPreset = require('../../../libs/ui/tailwind.preset.js');

/*
 * Note: createGlobPatternsForDependencies from @nx/next/tailwind doesn't work with --turbo.
 * Instead, we manually include the shared lib paths below.
 * See: https://github.com/nrwl/nx/issues/26510
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [uiPreset],
  content: [
    join(__dirname, '{src,pages,components,app}/**/*.{ts,tsx,js,jsx,html}'),
    join(__dirname, '../../../libs/ui/src/**/*.{ts,tsx,js,jsx,html}'),
  ],
};
