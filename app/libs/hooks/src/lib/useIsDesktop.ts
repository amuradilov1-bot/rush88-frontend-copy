import { useEffect, useState } from 'react';

const MOBILE_BREAKPOINT = 768;

export const useIsDesktop = (breakPoint = MOBILE_BREAKPOINT) => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(`(min-width: ${breakPoint}px)`);

    const update = () => setIsDesktop(mq.matches);
    update();

    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
};
