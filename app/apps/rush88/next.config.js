/* eslint-disable @typescript-eslint/no-var-requires */

const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  // Use this to set Nx-specific options
  // See: https://nx.dev/recipes/next/next-config-setup
  nx: {},
  // Transpile workspace packages
  transpilePackages: ['@rush88/ui'],
  async rewrites() {
    return [
      {
        source: '/account',
        destination: 'http://localhost:3001/account',
      },
      {
        source: '/account/:path*',
        destination: 'http://localhost:3001/account/:path*', // Proxy to Account app zone
      },
    ];
  },
};

const plugins = [
  // Add more Next.js plugins to this list if needed.
  withNx,
];

const config = composePlugins(...plugins)(nextConfig);

module.exports = config;
