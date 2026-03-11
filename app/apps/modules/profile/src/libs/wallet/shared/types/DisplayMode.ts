export const DisplayMode = { crypto: 'crypto', fiat: 'fiat' } as const;
export type DisplayMode = (typeof DisplayMode)[keyof typeof DisplayMode];
