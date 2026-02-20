/* eslint-disable @typescript-eslint/no-var-requires */

const { composePlugins, withNx } = require('@nx/next');

/**
 * Account module configuration and rewrites.
 * @see app/apps/modules/account/next.config.js for reference when making changes.
 */
const ACCOUNT_APP_URL = process.env.ACCOUNT_APP_URL || 'http://localhost:3001';
const AccountModule = {
  /** Maps user-friendly auth URLs to the account module's basePath routes. */
  authPageRewrites: [
    { source: '/login', destination: `${ACCOUNT_APP_URL}/account/login` },
    {
      source: '/register',
      destination: `${ACCOUNT_APP_URL}/account/register`,
    },
    { source: '/logout', destination: `${ACCOUNT_APP_URL}/account/logout` },
  ],

  /** Proxies all /account/* requests to the account module. */
  routeRewrites: [
    { source: '/account', destination: `${ACCOUNT_APP_URL}/account` },
    {
      source: '/account/:path*',
      destination: `${ACCOUNT_APP_URL}/account/:path*`,
    },
  ],

  /** Proxies static assets (CSS, JS, images) using the module's assetPrefix. */
  assetRewrites: [
    {
      source: '/account-static/_next/:path*',
      destination: `${ACCOUNT_APP_URL}/account-static/_next/:path*`,
    },
  ],

  getAllRewrites() {
    return [
      ...this.authPageRewrites,
      ...this.routeRewrites,
      ...this.assetRewrites,
    ];
  },
};

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  nx: {},
  transpilePackages: ['@rush88/ui', '@rush88/layouts'],
  async rewrites() {
    return [...AccountModule.getAllRewrites()];
  },
};

const plugins = [withNx];

module.exports = composePlugins(...plugins)(nextConfig);
