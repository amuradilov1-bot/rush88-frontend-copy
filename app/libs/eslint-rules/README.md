# @rush88/eslint-rules

Custom ESLint rules for the Rush88 monorepo. These rules encode project conventions that can't be expressed with off-the-shelf plugins — enforcing approved abstractions, preventing footguns, and surfacing helpful error messages that point straight to the right alternative.

The plugin is consumed by the root `eslint.config.mjs` under the `@rush88/` namespace and applies workspace-wide.

---

## Rules

### `@rush88/no-restricted-fetch`

Disallows calling the global `fetch()` API directly. All HTTP requests must go through one of the approved wrappers in `@rush88/api`:

| Wrapper | When to use |
|---|---|
| `fetchWrapper` | Unauthenticated requests — adds error normalisation and a 15s timeout |
| `authFetch` | Authenticated requests — attaches auth tokens automatically |
| `authFetchWithRetry` | Authenticated requests that need resilience — retries on 401 by refreshing the token |

**Allowed files** (the wrappers themselves are exempt):

- `libs/api/src/lib/fetch/fetchWrapper.ts`
- `libs/api/src/lib/featureFlags.ts`

**Further reading:**

- Architecture: `docs/adr/002-multi-zone-authentication.md`
- Token providers: `docs/auth/auth-token-providers.md`
- Token refresh: `docs/auth/auth-token-refresh.md`

---

### `@rush88/prefer-auth-fetch`

**Severity:** `warn`

Warns when `fetchWrapper(...)` is called outside its implementation files. `fetchWrapper` does not inject auth tokens, so using it for authenticated endpoints will silently produce unauthenticated requests.

**What to use instead** (both from `@rush88/api`):

| Alternative | When to use |
|---|---|
| `authFetch` | Attaches the current access token automatically |
| `authFetchWithRetry` | Like `authFetch`, but also retries on 401 by refreshing the token |

**Allowed files** (exempt from the rule):

- `libs/api/src/lib/fetch/fetchWrapper.ts` — the implementation itself
- `libs/api/src/lib/fetch/authFetch.ts` — uses `fetchWrapper` internally

**Suppress for intentional unauthenticated calls** (e.g. login, token refresh, public endpoints):

```js
// eslint-disable-next-line @rush88/prefer-auth-fetch
fetchWrapper('/auth/login', options);
```

---

### `@rush88/prefer-auth-fetch-with-retry`

**Severity:** `warn`

Warns when `authFetch(...)` is called outside its implementation file. `authFetch` attaches tokens but does not retry on 401 — if the access token expires mid-session the request will fail silently instead of refreshing and retrying.

**What to use instead:**

- `authFetchWithRetry` — attaches the current token; on 401, refreshes the token and retries; on refresh failure, redirects to login (server) or calls `signOut()` (client)

**Allowed file** (exempt from the rule):

- `libs/api/src/lib/fetch/authFetch.ts` — the implementation itself

**Suppress when token expiry is not a concern** (e.g. logout, fire-and-forget):

```js
// eslint-disable-next-line @rush88/prefer-auth-fetch-with-retry
authFetch('/auth/logout', options);
```

---

## Adding a new rule

### 1. Create the rule file

Add a new file at `src/rules/<rule-name>.js`. Use kebab-case matching the rule name.

```js
// src/rules/my-rule.js

/** @type {import('eslint').Rule.RuleModule} */
const rule = {
  meta: {
    type: 'problem', // 'problem' | 'suggestion' | 'layout'
    docs: {
      description: 'One-line description shown in IDE tooltips',
      recommended: true,
    },
    schema: [], // JSON Schema for rule options; [] means no options
    messages: {
      myMessageId: 'Explain the violation and point to the fix.',
    },
  },
  create: context => ({
    // Visitor key — any ESTree node type
    Identifier: node => {
      if (node.name !== 'something') return;
      context.report({ node, messageId: 'myMessageId' });
    },
  }),
};

export default rule;
```

Key points:

- The file must use ESM (`export default`). The package is `"type": "module"`.
- `meta.messages` is preferred over inline `message` strings — it keeps error text in one place and is required for `messageId` reporting.
- Use `context.getSourceCode().getScope(node)` (not the deprecated `context.getScope()`) to walk the scope chain.
- Use `context.getFilename()` to allow or skip specific files.

### 2. Write tests

Add `src/rules/<rule-name>.spec.js` alongside the rule. Use ESLint's built-in `RuleTester` — no extra test library needed.

```js
// src/rules/my-rule.spec.js
import { RuleTester } from 'eslint';
import rule from './my-rule.js';

const tester = new RuleTester({ languageOptions: { ecmaVersion: 2022 } });

tester.run('my-rule', rule, {
  valid: [
    // Code that must NOT trigger the rule
    { code: 'something_else()', filename: '/project/apps/rush88/src/page.ts' },
  ],
  invalid: [
    // Code that MUST trigger the rule
    {
      code: 'something()',
      filename: '/project/apps/rush88/src/page.ts',
      errors: [{ messageId: 'myMessageId' }],
    },
  ],
});
```

Run tests:

```bash
npm exec nx test eslint-rules
```

`RuleTester` throws on any failure, so a passing test run means all valid/invalid cases are correct.

### 3. Register the rule in the plugin

Open `src/index.js` and add your rule:

```js
import noRestrictedFetch from './rules/no-restricted-fetch.js';
import myRule from './rules/my-rule.js';          // add this

const plugin = {
  rules: {
    'no-restricted-fetch': noRestrictedFetch,
    'my-rule': myRule,                            // and this
  },
};

export default plugin;
```

The key in `rules` becomes the rule name used in config (without the `@rush88/` prefix).

### 4. Enable the rule in `eslint.config.mjs`

Open `app/eslint.config.mjs` and add the rule inside the `@rush88` plugin block:

```js
{
  files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
  plugins: { '@rush88': rushEslintRules },
  rules: {
    '@rush88/no-restricted-fetch': 'error',
    '@rush88/my-rule': 'error',   // add this
  },
},
```

Severity options: `'error'` (blocks CI), `'warn'` (advisory), `'off'` (disabled).

### 5. Verify end-to-end

```bash
# Tests pass
npm exec nx test eslint-rules

# Plugin lints cleanly
npm exec nx lint eslint-rules

# Rule fires where expected
npm exec nx lint <affected-project>
```
