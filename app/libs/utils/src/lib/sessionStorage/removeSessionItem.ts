import { isServer } from '../isServer';

export const removeSessionItem = (key: string): void => {
  if (isServer()) return;
  sessionStorage.removeItem(key);
};
