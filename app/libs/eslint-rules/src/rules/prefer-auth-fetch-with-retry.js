const ALLOWED_FILES = ['libs/api/src/lib/fetch/authFetch.ts'];

const isAllowedFile = filename => {
  const normalized = filename.replace(/\\/g, '/');
  return ALLOWED_FILES.some(f => normalized.endsWith(f));
};

/** @type {import('eslint').Rule.RuleModule} */
const rule = {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Prefer authFetchWithRetry over authFetch to handle token expiry automatically',
      recommended: true,
    },
    schema: [],
    messages: {
      preferAuthFetchWithRetry:
        '`authFetch` does not retry on 401. If the access token expires mid-session, this request\n' +
        'will fail silently instead of refreshing the token and retrying.\n\n' +
        'Consider using `authFetchWithRetry` from `@rush88/api`, which:\n' +
        '  • attaches the current access token automatically\n' +
        '  • on 401: refreshes the token and retries the original request\n' +
        '  • on refresh failure: redirects to login (server) or calls signOut() (client)\n\n' +
        'If token expiry is not a concern for this call (e.g. logout, fire-and-forget),\n' +
        'suppress this warning with:\n' +
        '  // eslint-disable-next-line @rush88/prefer-auth-fetch-with-retry\n\n' +
        'Docs:\n' +
        '  • Architecture   : docs/adr/002-multi-zone-authentication.md\n' +
        '  • Token providers: docs/auth/auth-token-providers.md\n' +
        '  • Token refresh  : docs/auth/auth-token-refresh.md',
    },
  },
  create: context => ({
    CallExpression: node => {
      if (node.callee.type !== 'Identifier' || node.callee.name !== 'authFetch')
        return;
      if (isAllowedFile(context.filename)) return;
      context.report({
        node: node.callee,
        messageId: 'preferAuthFetchWithRetry',
      });
    },
  }),
};

export default rule;
