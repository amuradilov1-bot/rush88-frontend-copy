const SPLIT_CHAR = '/';

export const stripUrlPrefixes = (url: string, count: number): string => {
  const segments = url.split(SPLIT_CHAR).filter(Boolean);
  return SPLIT_CHAR + segments.slice(count).join(SPLIT_CHAR);
};
