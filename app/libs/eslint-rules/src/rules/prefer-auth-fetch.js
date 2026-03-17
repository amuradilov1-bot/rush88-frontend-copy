const ALLOWED_FILES = [
  'libs/api/src/lib/fetch/fetchWrapper.ts',
  'libs/api/src/lib/fetch/authFetch.ts',
];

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
        'Prefer authFetch or authFetchWithRetry over fetchWrapper for authenticated endpoints',
      recommended: true,
    },
    schema: [],
    messages: {
      preferAuthFetch:
        '`fetchWrapper` does not inject auth tokens and will make unauthenticated requests.\n' +
        'If this endpoint requires authentication, use one of the approved alternatives from `@casino/api`:\n\n' +
        '  • `authFetch`          — attaches the current access token automatically\n' +
        '  • `authFetchWithRetry` — like authFetch, but also retries on 401 by refreshing the token\n\n' +
        'If this is intentionally unauthenticated (e.g. login, token refresh, public endpoint),\n' +
        'suppress this warning with:\n' +
        '  // eslint-disable-next-line @casino/prefer-auth-fetch\n\n' +
        'Docs:\n' +
        '  • Architecture   : docs/adr/002-multi-zone-authentication.md\n' +
        '  • Token providers: docs/auth/auth-token-providers.md\n' +
        '  • Token refresh  : docs/auth/auth-token-refresh.md',
    },
  },
  create: context => ({
    CallExpression: node => {
      if (
        node.callee.type !== 'Identifier' ||
        node.callee.name !== 'fetchWrapper'
      )
        return;
      if (isAllowedFile(context.filename)) return;
      context.report({ node: node.callee, messageId: 'preferAuthFetch' });
    },
  }),
};

export default rule;
