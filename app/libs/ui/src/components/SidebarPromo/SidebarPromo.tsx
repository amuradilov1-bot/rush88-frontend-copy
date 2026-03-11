import { HTMLAttributes, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import sidebarPromoBgSrc from '../../../public/images/SidebarPromoBg.svg';
import sidebarPromoBgLaptopSrc from '../../../public/images/SidebarPromoBg-laptop.svg';
import sidebarPromoBgMobileSrc from '../../../public/images/SidebarPromoBg-mobile.svg';

import { cn } from '../../utils';
import { SidebarPromoStyles } from './SidebarPromo.styles';
import { SidebarPromoVariant } from './type/SidebarPromoVariant';

export type SidebarPromoLabels = {
  coins: string;
  balance: string;
  coinsBalance: string;
};

export interface SidebarPromoProps extends HTMLAttributes<HTMLDivElement> {
  balance?: string | number;
  variant?: SidebarPromoVariant;
  label?: string | ReactNode;
  labelNumber?: string | ReactNode;
  showLabel?: boolean;
  coinIcon?: ReactNode;
  coinIconsmall?: ReactNode;
  className?: string;
  href?: string;
  labels?: Partial<SidebarPromoLabels>;
}

const defaultLabels: SidebarPromoLabels = {
  coins: 'COINS',
  balance: 'BALANCE',
  coinsBalance: 'Coins Balance',
};

export const SidebarPromo = ({
  balance,
  variant = 'responsive',
  label = 'RUSH',
  labelNumber = '88',
  coinIcon,
  coinIconsmall,
  className,
  href,
  labels,
  ...divProps
}: SidebarPromoProps) => {
  const mergedLabels: SidebarPromoLabels = {
    ...defaultLabels,
    ...(labels ?? {}),
  };

  const hasBalance =
    balance !== undefined && balance !== null && balance !== '';

  const renderVariant = (v: Exclude<SidebarPromoVariant, 'responsive'>) => {
    switch (v) {
      case 'desktop':
        return (
          <div className={cn(SidebarPromoStyles.desktop.wrapper)}>
            <div className={cn(SidebarPromoStyles.desktop.bg)}>
              <Image alt="img" src={sidebarPromoBgSrc} fill />
            </div>

            <div className={cn(SidebarPromoStyles.desktop.textSection)}>
              <div className={cn(SidebarPromoStyles.desktop.label)}>
                <div className="flex text-[20px] font-bold uppercase">
                  <span className="text-yellow-text">{label}</span>
                  <span className="text-white">{labelNumber}</span>
                </div>
                <div className="mb-1 font-bold">{mergedLabels.coins}</div>
              </div>

              {hasBalance && (
                <div className={cn(SidebarPromoStyles.desktop.balance)}>
                  {mergedLabels.balance} {balance}
                </div>
              )}
            </div>

            <div className={cn(SidebarPromoStyles.desktop.coinIcon)}>
              {coinIcon}
            </div>
          </div>
        );

      case 'laptop':
        return (
          <div className={cn(SidebarPromoStyles.laptop.wrapper)}>
            <div className={cn(SidebarPromoStyles.laptop.bg)}>
              <Image alt="img" src={sidebarPromoBgLaptopSrc} fill />
            </div>

            <div className={cn(SidebarPromoStyles.laptop.textSection)}>
              <div className={cn(SidebarPromoStyles.laptop.label)}>
                <div className="text-body-md flex uppercase">
                  <span className="text-yellow-text">{label}</span>
                  <span className="text-white">{labelNumber}</span>
                </div>
                <div className="text-[8px] font-bold text-white uppercase">
                  {mergedLabels.coinsBalance}
                </div>
              </div>

              {hasBalance && (
                <div className={cn(SidebarPromoStyles.laptop.balance)}>
                  {balance}
                </div>
              )}
            </div>

            <div className={cn(SidebarPromoStyles.laptop.coinIcon)}>
              {coinIcon}
            </div>
          </div>
        );

      case 'mobile':
        return (
          <div className={cn(SidebarPromoStyles.mobile.wrapper)}>
            <div className={cn(SidebarPromoStyles.mobile.bg)}>
              <Image alt="img" src={sidebarPromoBgMobileSrc} fill />
            </div>

            <div className={cn(SidebarPromoStyles.mobile.textSection)}>
              <div className={cn(SidebarPromoStyles.mobile.label)}>
                <div className="flex text-[10px] font-bold uppercase">
                  <span className="text-yellow-text">{label}</span>
                  <span className="text-white">{labelNumber}</span>
                </div>
                <div className="text-[10px] font-bold text-white uppercase">
                  {mergedLabels.coins}
                </div>
              </div>

              {hasBalance && (
                <div className={cn(SidebarPromoStyles.mobile.balance)}>
                  {balance}
                </div>
              )}
            </div>

            {hasBalance ? (
              <div className={cn(SidebarPromoStyles.mobile.coinIconsmall)}>
                {coinIconsmall}
              </div>
            ) : (
              <div className={cn(SidebarPromoStyles.mobile.coinIcon)}>
                {coinIcon}
              </div>
            )}
          </div>
        );
    }
  };

  const content =
    variant === 'responsive' ? (
      <>
        <div
          className={cn(
            SidebarPromoStyles.mobile.container,
            'lg:hidden',
            className,
          )}
        >
          {renderVariant('mobile')}
        </div>

        <div
          className={cn(
            SidebarPromoStyles.laptop.container,
            'hidden lg:inline-flex',
            className,
          )}
        >
          {renderVariant('laptop')}
        </div>
      </>
    ) : (
      renderVariant(variant)
    );

  if (href) {
    return (
      <Link href={href} className={cn('flex', className)}>
        {content}
      </Link>
    );
  }

  return (
    <div className={cn('flex', className)} {...divProps}>
      {content}
    </div>
  );
};
