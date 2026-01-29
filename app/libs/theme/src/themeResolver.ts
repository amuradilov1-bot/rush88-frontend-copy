import type { NextRequest } from 'next/server';

export const resolveTheme = (request: NextRequest) => {
  const host = request.headers.get('host') ?? '';
  const url = request.nextUrl.clone();

  if (host.includes('rush88.com')) {
    request.nextUrl.pathname = `/rush88${url.pathname}`;
    request.headers.set('x-theme', 'rush88');
  }
  if (host.includes('localhost')) {
    request.nextUrl.pathname = `/themeB${url.pathname}`;
    request.headers.set('x-theme', 'themeB');
  }
};
