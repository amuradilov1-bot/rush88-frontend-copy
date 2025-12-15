import type { NextRequest } from 'next/server';
import { i18nRouter } from 'next-i18n-router';

export function middleware(request: NextRequest) {
  const res = i18nRouter(request, {
    locales: ['en', 'nl'],
    defaultLocale: 'en',
  });

  return res;
}

export const config = {
  matcher: [],
};
