import type { NextRequest } from 'next/server';
import { i18nRouter } from 'next-i18n-router';

export const proxy = (request: NextRequest) => {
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
