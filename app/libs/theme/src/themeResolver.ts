import type { NextRequest } from 'next/server';

export const resolveTheme = (request: NextRequest) => {
  const host = request.headers.get('host') ?? '';
  const url = request.nextUrl.clone();
  const themesJson = process.env.APP_THEMES;
  if (!themesJson) return;

  const themes: Record<string, string> = JSON.parse(themesJson);

  for (const [domain, theme] of Object.entries(themes)) {
    if (host.includes(domain)) {
      request.nextUrl.pathname = `/${theme}${url.pathname}`;
      request.headers.set('x-theme', theme);
      break;
    }
  }
};
