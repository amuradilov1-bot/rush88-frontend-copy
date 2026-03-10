import { RuleTester } from 'eslint';
import rule from './prefer-auth-fetch-with-retry.js';

const tester = new RuleTester({ languageOptions: { ecmaVersion: 2022 } });

tester.run('prefer-auth-fetch-with-retry', rule, {
  valid: [
    // Allowed file — internal implementation
    {
      code: 'authFetch("/api/data")',
      filename: '/project/libs/api/src/lib/fetch/authFetch.ts',
    },
    // authFetchWithRetry itself is fine everywhere
    {
      code: 'authFetchWithRetry("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
    // fetchWrapper and other calls are not flagged by this rule
    {
      code: 'fetchWrapper("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
    {
      code: 'someOtherFunction("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
    },
  ],
  invalid: [
    {
      code: 'authFetch("/api/data")',
      filename: '/project/apps/rush88/src/page.ts',
      errors: [{ messageId: 'preferAuthFetchWithRetry' }],
    },
    {
      code: 'const res = await authFetch("/api/data")',
      filename: '/project/libs/some-feature/src/lib/feature.ts',
      errors: [{ messageId: 'preferAuthFetchWithRetry' }],
    },
  ],
});
