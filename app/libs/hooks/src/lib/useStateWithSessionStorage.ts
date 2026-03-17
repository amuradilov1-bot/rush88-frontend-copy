'use client';
import { useState, useCallback } from 'react';
import {
  getSessionItem,
  setSessionItem,
  removeSessionItem,
} from '@casino/utils';

export const useStateWithSessionStorage = <T>(
  key: string,
  fallback: T,
): [T, (value: T) => void, () => void] => {
  const [state, setState] = useState<T>(
    () => getSessionItem<T>(key) ?? fallback,
  );

  const set = useCallback(
    (value: T) => {
      setState(value);
      setSessionItem(key, value);
    },
    [key],
  );

  const remove = useCallback(() => {
    setState(fallback);
    removeSessionItem(key);
  }, [key, fallback]);

  return [state, set, remove];
};
