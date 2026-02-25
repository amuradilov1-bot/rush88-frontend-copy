'use client';

import { useRef, useState } from 'react';
import { Reply } from '../../../icons';
import { clsx } from 'clsx';

const clamp = (v: number, min = 0, max = 1) => Math.min(Math.max(v, min), max);

type SwipeReplyWrapperProps = {
  onReply: () => void;
  children: React.ReactNode;
};

export const SwipeReplyWrapper = ({
  onReply,
  children,
}: SwipeReplyWrapperProps) => {
  const startX = useRef<number | null>(null);
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const SWIPE_THRESHOLD = 120;
  const MAX_SWIPE = -140;
  const APPEAR_OFFSET = 55;

  const absOffset = Math.abs(offsetX);

  const indicatorProgress = clamp(
    (absOffset - APPEAR_OFFSET) / (SWIPE_THRESHOLD - APPEAR_OFFSET),
  );

  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (startX.current === null) return;

    const deltaX = e.clientX - startX.current;
    if (deltaX < 0) {
      setOffsetX(Math.max(deltaX, MAX_SWIPE));
    }
  };

  const onPointerUp = () => {
    if (indicatorProgress === 1) {
      onReply();
    }

    setOffsetX(0);
    setIsDragging(false);
    startX.current = null;
  };

  const MIN_WIDTH = 32;
  const MAX_WIDTH = 96;

  const width = MIN_WIDTH + (MAX_WIDTH - MIN_WIDTH) * indicatorProgress;

  const opacity = indicatorProgress;
  const showText = indicatorProgress === 1;

  return (
    <div className="relative overflow-hidden">
      <div
        className={clsx(
          'pointer-events-none absolute top-1/2 right-4 z-10 -translate-y-1/2',
          isDragging
            ? 'transition-none'
            : 'transition-opacity duration-150 ease-out',
        )}
        style={{
          opacity,
        }}
      >
        <div
          className={clsx(
            'flex h-8 w-full items-center justify-between rounded-full',
            showText ? 'bg-tertiary-430' : 'bg-tertiary-450',
            isDragging
              ? 'transition-none'
              : 'transition-[width,background-color] duration-200 ease-out',
          )}
          style={{ width }}
        >
          <div className="flex w-full items-center justify-between overflow-hidden">
            <span
              className={clsx(
                'block h-8 w-8 min-w-8 rounded-full p-2',
                showText
                  ? 'bg-disabled-180 text-white'
                  : 'text-tertiary-100 bg-tertiary-380',
              )}
            >
              <Reply />
            </span>

            <span
              className={clsx(
                'flex grow justify-center text-xs whitespace-nowrap text-white',
                'transition-all duration-200 ease-out',
                showText
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-3 opacity-0',
              )}
            >
              Reply
            </span>
          </div>
        </div>
      </div>

      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={clsx(
          'transform touch-pan-y',
          isDragging
            ? 'transition-none'
            : 'transition-transform duration-200 ease-out',
        )}
        style={{
          transform: `translateX(${offsetX}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
