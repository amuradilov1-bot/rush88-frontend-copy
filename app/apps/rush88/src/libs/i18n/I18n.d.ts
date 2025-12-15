// import the original type declarations
import 'i18next';

import * as resources from '@/locales';

type Resources = typeof resources;

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: Resources;
    ns: keyof Resources;
  }

  type ResourceNamespaces = keyof CustomTypeOptions['resources'];

  interface TFunction<
    Ns extends Namespace = ResourceNamespaces,
    KPrefix = undefined,
  > {
    /**
     * Case A — explicit namespace in the key string (e.g. "auth:some.path").
     * This overload lets TS accept and infer keys with "namespace:rest" form
     * without requiring the user to set the generic Ns.
     */
    <K extends `${ResourceNamespaces}:${string}`>(
      key: K,
      options?: Record<string, unknown>,
    ): string;

    /**
     * Case B — keys that rely on the generic/default namespace (no explicit prefix).
     * This preserves your stricter KeyPrefix-based typing for keys without prefix.
     */
    <K extends KeyPrefix<KPrefix, Ns>>(
      key: K,
      options?: Record<string, unknown>,
    ): string;

    /**
     * Arrays (fallbacks) — allow both forms in arrays.
     */
    <K extends `${ResourceNamespaces}:${string}` | KeyPrefix<KPrefix, Ns>>(
      keys: readonly K[] | K[],
      options?: Record<string, unknown>,
    ): string;
  }
}
