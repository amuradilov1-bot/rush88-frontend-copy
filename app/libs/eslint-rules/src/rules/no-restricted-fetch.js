const ALLOWED_FILES = [
  'libs/api/src/lib/fetch/fetchWrapper.ts',
  'libs/api/src/lib/featureFlags.ts',
];

const isAllowedFile = filename => {
  const normalized = filename.replace(/\\/g, '/');
  return ALLOWED_FILES.some(f => normalized.endsWith(f));
};

/** @type {import('eslint').Rule.RuleModule} */
const rule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow direct use of the global fetch API',
      recommended: true,
    },
    schema: [],
    messages: {
      noRestrictedFetch:
        'Do not use the global `fetch` API directly. Use one of the approved utilities from `@casino/api`:\n' +
        '  • `fetchWrapper`       — low-level HTTP with error normalisation & 15s timeout (unauthenticated)\n' +
        '  • `authFetch`          — attaches auth tokens automatically\n' +
        '  • `authFetchWithRetry` — like authFetch but retries on 401 by refreshing the token\n\n' +
        'Docs:\n' +
        '  • Architecture   : docs/adr/002-multi-zone-authentication.md\n' +
        '  • Token providers: docs/auth/auth-token-providers.md\n' +
        '  • Token refresh  : docs/auth/auth-token-refresh.md',
    },
  },
  create: context => ({
    CallExpression: node => {
      if (node.callee.type !== 'Identifier' || node.callee.name !== 'fetch')
        return;

      if (isAllowedFile(context.getFilename())) return;

      // Skip if 'fetch' is locally declared (not the global)
      const sourceCode = context.getSourceCode();
      let cur = sourceCode.getScope(node);
      while (cur) {
        const v = cur.set?.get('fetch');
        if (v && v.defs.length > 0) return;
        cur = cur.upper;
      }

      context.report({ node: node.callee, messageId: 'noRestrictedFetch' });
    },
  }),
};

export default rule;
