'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type UseScrollOverflowReturn<T extends HTMLElement> = {
  scrollRef: React.RefObject<T | null>;
  canScrollLeft: boolean;
  canScrollRight: boolean;
};

export const useScrollOverflow = <
  T extends HTMLElement = HTMLDivElement,
>(): UseScrollOverflowReturn<T> => {
  const scrollRef = useRef<T | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollOverflowState = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;
    setCanScrollLeft(element.scrollLeft > 0);
    setCanScrollRight(
      element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
    );
  }, []);

  useEffect(() => {
    const setupScrollOverflowObservers = () => {
      const element = scrollRef.current;
      if (!element) return;
      updateScrollOverflowState();
      element.addEventListener('scroll', updateScrollOverflowState);
      const observer = new ResizeObserver(updateScrollOverflowState);
      observer.observe(element);
      return () => {
        element.removeEventListener('scroll', updateScrollOverflowState);
        observer.disconnect();
      };
    };

    return setupScrollOverflowObservers();
  }, [updateScrollOverflowState]);

  return { scrollRef, canScrollLeft, canScrollRight };
};
