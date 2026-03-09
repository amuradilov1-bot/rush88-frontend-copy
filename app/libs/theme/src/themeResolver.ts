import type { NextRequest } from 'next/server';

export const resolveTheme = (request: NextRequest) => {
  const host = request.headers.get('host') ?? '';
  const url = request.nextUrl.clone();
  const themesJson = process.env.APP_THEMES;

  console.log(
    `Resolving theme for ${host} url ${url} original url ${request.nextUrl}`,
  );
  if (!themesJson) return;

  const themes: Record<string, string> = JSON.parse(themesJson);

  for (const [domain, theme] of Object.entries(themes)) {
    if (host.includes(domain)) {
      request.nextUrl.pathname = `/${theme}${url.pathname}`;
      if (
        request.nextUrl.pathname !== '/' &&
        request.nextUrl.pathname.endsWith('/')
      ) {
        request.nextUrl.pathname = request.nextUrl.pathname.slice(0, -1);
      }
      request.headers.set('x-theme', theme);

      return;
    }
  }

  console.error(
    `No theme found for host: ${host}, path: ${url.pathname}, nextUrl: ${request.nextUrl.pathname}`,
  );
};
