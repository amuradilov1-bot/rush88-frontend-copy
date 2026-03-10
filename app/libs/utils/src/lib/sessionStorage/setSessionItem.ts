import { isServer } from '../isServer';

export const setSessionItem = <T>(key: string, value: T): void => {
  if (isServer()) return;
  sessionStorage.setItem(key, JSON.stringify(value));
};
