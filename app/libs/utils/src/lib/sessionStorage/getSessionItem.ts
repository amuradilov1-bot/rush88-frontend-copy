import { isServer } from '../isServer';

export const getSessionItem = <T>(key: string): T | null => {
  if (isServer()) return null;
  const item = sessionStorage.getItem(key);
  if (!item) return null;
  try {
    return JSON.parse(item);
  } catch {
    return null;
  }
};
