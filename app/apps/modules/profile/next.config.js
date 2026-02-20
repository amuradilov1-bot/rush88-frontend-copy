//@ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  nx: {},
  /**
   * assetPrefix: Prefixes all static assets (CSS, JS, images) with '/account-static'.
   * Must be DIFFERENT from basePath so the main app can distinguish page requests
   * from asset requests when proxying. Without this, CSS/JS would fail to load
   * because the main app wouldn't know to forward /_next/* requests to this module.
   * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/assetPrefix
   */
  assetPrefix: process.env.NODE_ENV === 'production' ? '' : '/profile',
  transpilePackages: ['@rush88/ui'],
  images: {
    loaderFile: './src/image-loader.ts',
  },
};

const plugins = [withNx];

module.exports = composePlugins(...plugins)(nextConfig);
