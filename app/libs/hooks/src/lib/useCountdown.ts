'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

type UseCountdownReturn = {
  seconds: number;
  isFinished: boolean;
  restart: () => void;
};

export const useCountdown = (initialSeconds: number): UseCountdownReturn => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    intervalRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          clearTimer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer]);

  const restart = useCallback(() => {
    setSeconds(initialSeconds);
    startTimer();
  }, [initialSeconds, startTimer]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [startTimer, clearTimer]);

  return {
    seconds,
    isFinished: seconds === 0,
    restart,
  };
};
