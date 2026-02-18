'use client';

import { cn } from '../../utils';
import type { HTMLAttributes, ReactNode } from 'react';
import {
  headerVariants,
  leftSectionStyles,
  rightSectionStyles,
  logoContainerStyles,
} from './Header.styles';
import Link from 'next/link';

export type HeaderBaseProps = HTMLAttributes<HTMLElement> & {
  logo?: ReactNode;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  homeHref?: string;
  className?: string;
};

export const Header = ({
  logo,
  leftSlot,
  rightSlot,
  homeHref = '/',
  className,
  ...props
}: HeaderBaseProps) => {
  return (
    <header className={cn(headerVariants, className)} {...props}>
      <div className={cn(leftSectionStyles)}>
        {leftSlot}
        {logo ? (
          <Link href={homeHref} className={cn(logoContainerStyles)}>
            {logo}
          </Link>
        ) : null}
      </div>

      <div className={cn(rightSectionStyles)}>{rightSlot}</div>
    </header>
  );
};
