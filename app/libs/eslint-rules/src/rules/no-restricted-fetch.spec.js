import { RuleTester } from 'eslint';
import rule from './no-restricted-fetch.js';

const tester = new RuleTester({ languageOptions: { ecmaVersion: 2022 } });

tester.run('no-restricted-fetch', rule, {
  valid: [
    // Allowed files bypass the rule
    {
      code: 'fetch("/api/data")',
      filename: '/project/libs/api/src/lib/fetch/fetchWrapper.ts',
    },
    {
      code: 'fetch("/api/flags")',
      filename: '/project/libs/api/src/lib/featureFlags.ts',
    },
    // Locally declared function named fetch is not the global
    {
      code: 'function fetch(url) {} fetch("/api")',
      filename: '/project/apps/rush88/src/page.ts',
    },
    // Using approved wrappers is fine
    {
      code: 'fetchWrapper("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
    {
      code: 'authFetch("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
    {
      code: 'authFetchWithRetry("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
  ],
  invalid: [
    {
      code: 'fetch("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
      errors: [{ messageId: 'noRestrictedFetch' }],
    },
    {
      code: 'const res = await fetch("/api/data")',
      filename: '/project/libs/auth/src/lib/auth.ts',
      errors: [{ messageId: 'noRestrictedFetch' }],
    },
  ],
});
