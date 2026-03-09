import { useState } from 'react';

/**
 * Returns a stable copy of `value` that persists through modal close animations.
 * Only updates while modal is visible, preventing flicker when parent clears value.
 * Uses render-phase update (not useEffect) to avoid a one-frame lag.
 */
export const useStableModalValue = <T>(
  isVisible: boolean,
  value: T | undefined,
  fallback: T,
): T => {
  const [stable, setStable] = useState<T>(value ?? fallback);
  if (isVisible && value !== undefined && value !== stable) setStable(value);
  return stable;
};
