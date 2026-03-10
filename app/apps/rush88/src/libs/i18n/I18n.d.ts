// import the original type declarations
import 'i18next';

import type { ShellResources } from '@casino/locales';
import * as appLocales from '@/locales';

type AppResources = typeof appLocales;
type Resources = ShellResources & AppResources;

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
     * Case A — explicit namespace in the key string (e.g. "shell:footer.supportButton").
     */
    <K extends `${ResourceNamespaces}:${string}`>(
      key: K,
      options?: Record<string, unknown>,
    ): string;

    /**
     * Case B — keys that rely on the generic/default namespace (no explicit prefix).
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
