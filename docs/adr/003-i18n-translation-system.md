# ADR-003: Factory-Based i18n Translation System

**Status:** Accepted
**Date:** 2026-02-27
**Deciders:** Development Team

## Context

The platform consists of three Next.js apps in a multizone setup (`rush88`, `account`, `profile`), each requiring internationalization with:

- Shared shell UI (header, footer, sidebar) translated identically across all apps
- App-specific content namespaces (login forms, profile info, wallet labels, etc.)

## Decision

Implement a **factory-based i18n system** with **server-side preloading** and **serialized resource bundles** passed to client components.

Each app calls `createAppI18n()` once at module level, producing a fully configured `{ getTranslation, TranslationsProvider, initTranslations }` triple scoped to that app's namespaces.

### Architecture Overview

```
@casino/locales                    @casino/i18n
────────────────                   ──────────────────────────────────────
libs/locales/src/                  libs/i18n/src/lib/
  shell/{lang}.json   ─────────►   createAppI18n(config)
  index.ts                           mergedLoadLocale (internal router)
  ShellResources (type)              ├─ shell ns  → loadShellLocale
                                     ├─ inline ns → additionalBundles
                                     └─ app ns    → config.loadLocale
                                            │
                                    returns { getTranslation,
                                              TranslationsProvider,
                                              initTranslations }
                                            │
                          ┌─────────────────┴──────────────────┐
                          ▼                                     ▼
               RSC Layout                            Server Page / Component
               <TranslationsProvider                 const { t } = await
                 locale={locale}                       getTranslation(['common'])
                 namespaces={[...]}>                 t('account.login')
                 {children}
               </TranslationsProvider>
                          │
               initTranslations(locale, ns)   ← async, server-only
               i18n.getResourceBundle(...)    ← extracts loaded bundles
                          │
               <BaseTranslationsProvider      ← 'use client', receives plain
                 resources={plainObject}>       serializable JSON object
                 {children}
               </BaseTranslationsProvider>
                          │
               Client components: useTranslation()
```

### Components

#### 1. `@casino/locales` — Shell Locale Library

Located at `libs/locales/src/`, this library owns all shell-level translations shared across every app.

Structure:

```
libs/locales/src/
├── index.ts              # Exports ShellResources type + loadShellLocale
└── shell/
    ├── index.ts          # loadShellLocale dynamic import function
    ├── en.json           # Full translations (header, footer, sidebar, etc.)
    ├── nl.json           # Full translations
    └── {lang}.json       # Stub {} for remaining 19 languages
```

#### 2. `@casino/i18n` — Factory Library

Located at `libs/i18n/src/lib/createAppI18n.tsx`. The `createAppI18n` factory accepts:

```typescript
interface AppI18nConfig {
  supportedLngs?: string[]; // default: all 21 languages (see settings.ts)
  loadLocale: (lang: string, ns: string) => Promise<unknown>;
  sharedNamespaces?: string[]; // default: ['shell']
  namespaces?: string[]; // default: ['common']
  additionalBundles?: {
    [ns: string]: { [lang: string]: Record<string, unknown> };
  };
}
```

Internally it builds `mergedLoadLocale`, a routing function that dispatches namespace loads:

```typescript
const mergedLoadLocale = (lang: string, ns: string): Promise<unknown> => {
  if (sharedNamespaces.includes(ns)) {
    return loadShellLocale(lang); // → @casino/locales
  }
  if (ns in additionalBundles) {
    const bundle = additionalBundles[ns];
    return Promise.resolve(bundle[lang] ?? bundle["en"] ?? {}); // → inline
  }
  return loadLocale(lang, ns); // → app's own JSON files
};
```

`mergedLoadLocale` is a plain function, never a prop. It is captured in closure at factory call time, solving the RSC serialization constraint.

`@casino/i18n` also exports `settings.ts`, which provides shared defaults used across all apps:

- `languages`: the 21-code list `['en','nl','ru','fr','de','it','tr','pt','hi','fil','ja','pl','th','es','no','vi','fi','ur','ar','ig','zh']` — default value for `supportedLngs`
- `fallbackLng`: `'en'`
- `defaultNS`: `'common'`
- `cookieName`: `'i18next'` (locale persistence cookie)
- `headerName`: `'x-next-i18n-router-locale'` (locale header set by middleware)

The factory returns:

- **`getTranslation(ns?)`** — server action that reads locale from request header and initializes an i18next instance
- **`TranslationsProvider`** — async RSC component that preloads translations and passes bundles to client
- **`initTranslations(locale, ns?, i18nInstance?)`** — low-level init, used internally and available for advanced use (e.g. Jest tests)

#### 3. Async `TranslationsProvider` (RSC)

The `TranslationsProvider` returned by `createAppI18n` is an async React Server Component.

Key design points:

- Runs entirely on the server — no client JS for translation loading
- `resources` is a plain JSON-serializable object (`{ [locale]: { [ns]: Record<string, string> } }` — i18next `Resource` shape), safe to cross the RSC boundary
- `namespaces` prop is explicit, allowing layouts to preload only what their subtree needs

#### 4. Client `TranslationsProvider` (Base)

Located at `libs/i18n/src/lib/TranslationsProvider.tsx`. Receives the pre-loaded `resources` object and initializes i18next synchronously:

```typescript
'use client';

export function TranslationsProvider({ children, locale, namespaces, resources }) {
  const instance = useMemo(() => {
    const i18n = createInstance();
    i18n.use(initReactI18next).init({
      lng: locale,
      ns: namespaces,
      defaultNS: namespaces[0] ?? 'common',
      resources,
      interpolation: { escapeValue: false },
    });
    return i18n;
  }, [locale, namespaces, resources]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
```

Because `resources` is pre-populated, `init()` completes synchronously — no async fetch, no loading state, no null flash. The `useMemo` ensures a stable i18next instance across re-renders unless locale or resources change.

#### 5. `getTranslation` — Server-Side Translation

The `getTranslation` function (base, at `libs/i18n/src/lib/getTranslation.ts`) reads the locale from the `x-next-i18n-router-locale` request header set by the i18n routing middleware:

```typescript
"use server";
import { headers } from "next/headers";

export async function getTranslation(loadLocale, ns = [defaultNS]) {
  const headerList = await headers();
  const lng = headerList.get("x-next-i18n-router-locale") ?? "en";

  const { i18n } = await initTranslations(lng, ns, undefined, loadLocale);

  return {
    t: i18n.getFixedT(lng, ns),
    i18n,
    lng: i18n.resolvedLanguage ?? "en",
  };
}
```

The app-level `getTranslation` from `createAppI18n` wraps this, injecting `mergedLoadLocale` automatically so callers only specify which namespaces they need:

```typescript
// In a server page or server component:
const { t } = await getTranslation(["common"]);
t("account.login"); // key in 'common' namespace
t("shell:footer.supportButton"); // key in 'shell' namespace (ns:key syntax)
```

#### 6. Locale Routing

The i18n router middleware sets the `x-next-i18n-router-locale` header on every request. `getTranslation` reads this header — no `locale` param needed in server pages. Layouts receive `locale` from Next.js route params and forward it explicitly to `TranslationsProvider`.

## Implementation Checklist

### Adding a new app

1. Create `src/libs/i18n/index.ts` — call `createAppI18n` with the app's config

   ```typescript
   // src/libs/i18n/index.ts — minimal config (only loadLocale is required)
   import { createAppI18n } from "@casino/i18n";

   export const { getTranslation, TranslationsProvider, initTranslations } =
     createAppI18n({
       loadLocale: (lang, ns) => import(`../locales/${lang}/${ns}.json`),
       // supportedLngs defaults to all 21 languages from settings.ts
       // sharedNamespaces defaults to ['shell']
       // namespaces defaults to ['common']
     });
   ```

   (real example: `apps/rush88/src/libs/i18n/index.ts`; for a multi-namespace config see `apps/modules/profile/src/libs/i18n/index.ts`)

2. Create `src/libs/i18n/I18n.d.ts` — merge `ShellResources & AppResources`

   (real example: `apps/rush88/src/libs/i18n/I18n.d.ts`)

3. Create `src/libs/locales/en/common.json` (minimum) and `src/libs/locales/index.ts` barrel

   ```json
   // src/libs/locales/en/common.json
   { "page.title": "My App" }
   ```

   ```typescript
   // src/libs/locales/index.ts
   export { default as common } from "./en/common.json";
   ```

   (real example: `apps/modules/account/src/libs/locales/index.ts`)

4. Add `TranslationsProvider` to the app's locale layout

   ```typescript
   // src/app/[locale]/layout.tsx
   import { TranslationsProvider } from '@/libs/i18n';

   export default async function Layout({ children, params }) {
     const { locale } = await params;
     return (
       // namespaces prop is optional — omitting it loads allNamespaces (sharedNamespaces + namespaces + additionalBundles keys)
       <TranslationsProvider locale={locale}>
         {children}
       </TranslationsProvider>
     );
   }
   ```

   (real example: `apps/rush88/src/app/[locale]/layout.tsx`)

5. Use `getTranslation` in server pages/components, `useTranslation()` in client components

   ```typescript
   // Server page
   import { getTranslation } from '@/libs/i18n';

   export default async function Page() {
     const { t } = await getTranslation(['common']);
     return <h1>{t('page.title')}</h1>;
   }

   // Client component
   'use client';
   import { useTranslation } from 'react-i18next';

   export function MyClientButton() {
     const { t } = useTranslation('common');
     return <button>{t('page.title')}</button>;
   }
   ```

   (real example: `apps/modules/account/src/app/[locale]/_base/login/page.tsx`)

### Adding a new language (e.g. `de`)

1. Add `libs/locales/src/shell/{lang}.json` (can be `{}` stub initially)

   ```json
   // libs/locales/src/shell/de.json
   {}
   ```

2. Add `src/libs/locales/{lang}/{ns}.json` for each app namespace

   ```json
   // apps/rush88/src/libs/locales/de/common.json
   { "page.title": "Willkommen bei Rush88" }
   ```

3. Add the lang code to the app's `supportedLngs` array in `createAppI18n`

   ```typescript
   supportedLngs: ['en', 'nl', 'de'],  // ← add 'de'
   ```

### Adding a new namespace (e.g. `promotions`)

1. Add `src/libs/locales/{lang}/{ns}.json` for each supported language

   ```json
   // src/libs/locales/en/promotions.json
   { "banner.title": "Claim your bonus" }

   // src/libs/locales/nl/promotions.json
   { "banner.title": "Claim uw bonus" }
   ```

2. Add the namespace to `namespaces` in `createAppI18n` config

   ```typescript
   namespaces: ['common', 'promotions'],
   ```

3. Add the namespace to the layout's `TranslationsProvider` `namespaces` prop

   ```tsx
   <TranslationsProvider locale={locale} namespaces={['shell', 'common', 'promotions']}>
   ```

4. Re-export from `src/libs/locales/index.ts` for type inference

   ```typescript
   // src/libs/locales/index.ts
   export { default as common } from "./en/common.json";
   export { default as promotions } from "./en/promotions.json"; // ← add
   ```

### Adding an inline namespace (e.g. `errors`)

1. Import the data object(s) from their source package

   ```typescript
   import { errorsEn, errorsNl } from "@casino/error-handling";
   ```

2. Add the namespace to `additionalBundles` in `createAppI18n` config

   ```typescript
   additionalBundles: {
     errors: {
       en: errorsEn,
       nl: errorsNl,
     },
   },
   ```

3. Add the namespace to the layout's `TranslationsProvider` `namespaces` prop (no JSON file needed)

   ```tsx
   <TranslationsProvider locale={locale} namespaces={['shell', 'common', 'errors']}>
   ```

   (real example: `apps/modules/account/src/app/[locale]/_base/layout.tsx`)
