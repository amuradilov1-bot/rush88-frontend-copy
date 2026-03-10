import { RuleTester } from 'eslint';
import rule from './prefer-auth-fetch.js';

const tester = new RuleTester({ languageOptions: { ecmaVersion: 2022 } });

tester.run('prefer-auth-fetch', rule, {
  valid: [
    {
      code: 'fetchWrapper("/api/data")',
      filename: '/project/libs/api/src/lib/fetch/fetchWrapper.ts',
    },
    {
      code: 'fetchWrapper("/api/data")',
      filename: '/project/libs/api/src/lib/fetch/authFetch.ts',
    },
    {
      code: 'authFetch("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
    {
      code: 'authFetchWithRetry("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
    {
      code: 'someOtherFunction("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
  ],
  invalid: [
    {
      code: 'fetchWrapper("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
      errors: [{ messageId: 'preferAuthFetch' }],
    },
    {
      code: 'const res = await fetchWrapper("/api/data")',
      filename: '/project/libs/auth/src/lib/auth.ts',
      errors: [{ messageId: 'preferAuthFetch' }],
    },
  ],
});
