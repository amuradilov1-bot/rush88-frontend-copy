import { isServer } from '../isServer';

export function setSessionItem<T>(key: string, value: T): void {
  if (isServer()) return;
  sessionStorage.setItem(key, JSON.stringify(value));
}
