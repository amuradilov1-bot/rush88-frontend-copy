import noRestrictedFetch from './rules/no-restricted-fetch.js';
import preferAuthFetch from './rules/prefer-auth-fetch.js';
import preferAuthFetchWithRetry from './rules/prefer-auth-fetch-with-retry.js';

const plugin = {
  rules: {
    'no-restricted-fetch': noRestrictedFetch,
    'prefer-auth-fetch': preferAuthFetch,
    'prefer-auth-fetch-with-retry': preferAuthFetchWithRetry,
  },
};

export default plugin;
