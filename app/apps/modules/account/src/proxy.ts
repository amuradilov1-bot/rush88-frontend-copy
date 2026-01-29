import type { NextRequest } from 'next/server';
import { i18nRouter } from 'next-i18n-router';
import { resolveTheme } from '@rush88/theme';

export function proxy(request: NextRequest) {
  resolveTheme(request);

  const res = i18nRouter(request, {
    locales: ['en', 'nl'],
    defaultLocale: 'en',
  });

  return res;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
