'use client';

import * as React from 'react';
import { Pagination as PaginationComponent } from '../../Pagination';

type PaginationProps = {
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  onPageChange?: (page: number) => void;
};

export const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  const handlePrev = React.useCallback<
    React.MouseEventHandler<HTMLAnchorElement>
  >(
    e => {
      e.preventDefault();
      if (!hasPrev) return;
      onPageChange?.(currentPage - 1);
    },
    [currentPage, hasPrev, onPageChange],
  );

  const handleNext = React.useCallback<
    React.MouseEventHandler<HTMLAnchorElement>
  >(
    e => {
      e.preventDefault();
      if (!hasNext) return;
      onPageChange?.(currentPage + 1);
    },
    [currentPage, hasNext, onPageChange],
  );

  if (totalPages <= 1) {
    return null;
  }

  return (
    <PaginationComponent.Root>
      <PaginationComponent.Content>
        <PaginationComponent.Item>
          <PaginationComponent.Previous
            href="#"
            aria-disabled={!hasPrev}
            onClick={handlePrev}
          />
        </PaginationComponent.Item>

        {renderPageItems(totalPages, currentPage, onPageChange)}

        <PaginationComponent.Item>
          <PaginationComponent.Next
            href="#"
            aria-disabled={!hasNext}
            onClick={handleNext}
          />
        </PaginationComponent.Item>
      </PaginationComponent.Content>
    </PaginationComponent.Root>
  );
};

type PageElement = number | 'ellipsis';

export const renderPageItems = (
  totalPages: number,
  currentPage: number,
  onPageChange?: (page: number) => void,
) => {
  const pages = getPageList(totalPages, currentPage);
  return pages.map((p, idx) => {
    if (p === 'ellipsis') {
      return (
        <PaginationComponent.Item key={`e-${idx}`}>
          <PaginationComponent.Ellipsis />
        </PaginationComponent.Item>
      );
    }
    const pageNum = p as number;
    const isActive = pageNum === currentPage;
    return (
      <PaginationComponent.Item key={pageNum}>
        <PaginationComponent.Link
          href="#"
          isActive={isActive}
          aria-current={isActive ? 'page' : undefined}
          onClick={e => {
            e.preventDefault();
            if (!isActive) onPageChange?.(pageNum);
          }}
        >
          {pageNum}
        </PaginationComponent.Link>
      </PaginationComponent.Item>
    );
  });
};

const range = (start: number, end: number): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

const getPageList = (
  totalPages: number,
  currentPage: number,
  siblingCount = 1,
): PageElement[] => {
  const totalPageNumbers = siblingCount * 2 + 5;

  if (totalPages <= totalPageNumbers) {
    return range(1, totalPages);
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

  const showLeftEllipsis = leftSiblingIndex > 2;
  const showRightEllipsis = rightSiblingIndex < totalPages - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftItemCount = 3 + 2 * siblingCount;
    const leftRange = range(1, leftItemCount);
    return [...leftRange, 'ellipsis', totalPages];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightItemCount = 3 + 2 * siblingCount;
    const rightRange = range(totalPages - rightItemCount + 1, totalPages);
    return [1, 'ellipsis', ...rightRange];
  }

  const middleRange = range(leftSiblingIndex, rightSiblingIndex);
  return [1, 'ellipsis', ...middleRange, 'ellipsis', totalPages];
};
