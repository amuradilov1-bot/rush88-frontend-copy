import { useEffect } from 'react';

export const useOnEscapeKey = (
  handler: (event: KeyboardEvent) => void,
  isActive = true,
) => {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handler(event);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handler, isActive]);
};
