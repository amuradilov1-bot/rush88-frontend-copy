import type { StorybookConfig } from '@storybook/react-vite';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { mergeConfig } from 'vite';
import { join } from 'path';
import svgr from 'vite-plugin-svgr';

const config: StorybookConfig = {
  stories: ['../src/components/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-interactions'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  async viteFinal(viteConfig) {
    return mergeConfig(viteConfig, {
      plugins: [
        nxViteTsPaths(),
        svgr({
          svgrOptions: {
            exportType: 'default',
          },
        }),
      ],
      resolve: {
        alias: {
          '@rush88/ui': join(__dirname, '../src'),
          'virtual:brand-rush88.css': join(
            __dirname,
            '../../../libs/ui/src/styles/globals.css',
          ),
          /*          'virtual:brand-other.css': join(
            __dirname,
            '../../../apps/other/src/app/theme.css',
          ),*/
        },
        extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
      },
      define: {
        'process.env.STORYBOOK': JSON.stringify('true'),
      },
      assetsInclude: [
        '**/*.png',
        '**/*.jpg',
        '**/*.jpeg',
        '**/*.gif',
        '**/*.svg',
      ],
    });
  },
};

export default config;
