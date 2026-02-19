import { isServer } from '../isServer';

export function removeSessionItem(key: string): void {
  if (isServer()) return;
  sessionStorage.removeItem(key);
}
