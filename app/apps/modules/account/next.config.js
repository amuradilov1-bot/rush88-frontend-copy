//@ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  // Use this to set Nx-specific options
  // See: https://nx.dev/recipes/next/next-config-setup
  nx: {},
  basePath: '/account',
  assetPrefix: '/account',
  transpilePackages: ['@rush88/ui'],
};

const plugins = [withNx];

module.exports = composePlugins(...plugins)(nextConfig);
