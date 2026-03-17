import { useSyncExternalStore } from 'react';

/* eslint-disable @typescript-eslint/no-empty-function   */
const emptySubscribe = () => () => {};

export const useIsMounted = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
