# @casino/i18n

Shared i18n integration for Next.js apps/modules in this monorepo.
It provides server + client helpers to resolve locale, load namespaces, and hydrate translations into React.

## Key exports

- `createAppI18n(config)` – app-level factory that composes locale loading (shared + app namespaces) and returns:
  - `getTranslation`
  - `TranslationsProvider`
  - `initTranslations`
- `getTranslation(loadLocale, ns?)` – server helper that reads locale from request header and returns `{ t, i18n, lng }`.
- `TranslationsProvider` – client provider that creates an i18next instance from preloaded resources.
- `initTranslations(locale, namespaces, ...)` – low-level i18next initialization with backend-based namespace loading.
- `settings` – shared constants like supported languages, fallback language, default namespace, cookie/header names.

## Server to client flow

1. Server resolves locale (header-based with fallback) and requested namespaces.
2. Server initializes i18next and loads namespace resources.
3. Resources are passed to `TranslationsProvider` on the client, which hydrates i18next for React components.

## Defaults

- Fallback language: `en` (`fallbackLng`)
- Default namespace: `common` (`defaultNS`)

## Running unit tests

Run `nx test @casino/i18n` to execute the unit tests via [Jest](https://jestjs.io).
