export const loadShellLocale = (lang: string): Promise<unknown> =>
  import(`./${lang}.json`);
