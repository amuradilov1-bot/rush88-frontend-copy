'use client';

import React, { useRef, useEffect } from 'react';
import { useVirtualizer, VirtualItem } from '@tanstack/react-virtual';
import { useTranslation } from 'react-i18next';
import { cn } from '../../utils';

export type InfiniteListProps = {
  children: (item: VirtualItem) => React.ReactNode;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  fetchNextPage?: () => Promise<unknown>;
  totalCount: number;
  estimatedItemSize?: number;
  overscan?: number;
  className?: string;
  containerClassName?: string;
  itemClassName?: string;
  loadingIndicator?: React.ReactNode;
  endMessage?: React.ReactNode;
  gap?: number;
};

export const InfiniteList = ({
  children,
  hasNextPage = false,
  isFetchingNextPage = false,
  fetchNextPage,
  totalCount,
  estimatedItemSize = 50,
  overscan = 10,
  className,
  containerClassName,
  itemClassName,
  loadingIndicator,
  endMessage,
  gap = 0,
}: InfiniteListProps) => {
  const { t } = useTranslation();
  const parentRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: hasNextPage ? totalCount + 1 : totalCount,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimatedItemSize,
    overscan,
    gap,
  });

  const items = virtualizer.getVirtualItems();

  useEffect(() => {
    const [lastItem] = [...items].reverse();

    if (!lastItem) {
      return;
    }

    if (
      lastItem.index >= totalCount - 1 &&
      hasNextPage &&
      !isFetchingNextPage &&
      fetchNextPage
    ) {
      fetchNextPage();
    }
  }, [hasNextPage, fetchNextPage, totalCount, isFetchingNextPage, items]);

  const renderItem = (virtualItem: VirtualItem) => {
    const isLoaderRow = virtualItem.index > totalCount - 1;

    if (isLoaderRow) {
      return (
        <div
          key={virtualItem.key}
          data-index={virtualItem.index}
          ref={virtualizer.measureElement}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            transform: `translateY(${virtualItem.start}px)`,
          }}
          className={cn('flex items-center justify-center py-4', itemClassName)}
        >
          {isFetchingNextPage ? (
            loadingIndicator || (
              <div className="text-sm text-gray-500">
                {t('infiniteList.loadingMore')}
              </div>
            )
          ) : hasNextPage ? (
            <div className="text-sm text-gray-500">
              {t('infiniteList.loadMore')}
            </div>
          ) : (
            endMessage || (
              <div className="text-sm text-gray-500">
                {t('infiniteList.nothingMore')}
              </div>
            )
          )}
        </div>
      );
    }

    return (
      <div
        key={virtualItem.key}
        data-index={virtualItem.index}
        ref={virtualizer.measureElement}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          transform: `translateY(${virtualItem.start}px)`,
        }}
        className={cn(itemClassName)}
      >
        {children(virtualItem)}
      </div>
    );
  };

  return (
    <div
      ref={parentRef}
      className={cn('h-full w-full overflow-auto', containerClassName)}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
        className={cn(className)}
      >
        {items.map(renderItem)}
      </div>
    </div>
  );
};
