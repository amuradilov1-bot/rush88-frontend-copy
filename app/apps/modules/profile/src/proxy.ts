import type { NextRequest } from 'next/server';
import { i18nRouter } from 'next-i18n-router';
import { resolveTheme } from '@rush88/theme';

export const proxy = (request: NextRequest) => {
  resolveTheme(request);

  // TODO: keep this i18nROuter locales and defaultLocale in some shared config to avoid copy paste per app
  const res = i18nRouter(request, {
    locales: ['en', 'nl'],
    defaultLocale: 'en',
  });

  return res;
};

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|images|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
