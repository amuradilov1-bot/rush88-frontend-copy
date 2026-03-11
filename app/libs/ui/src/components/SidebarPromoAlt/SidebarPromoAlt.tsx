import { ElementType, HTMLAttributes, ReactNode } from 'react';
import Image from 'next/image';
import sidebarPromoAltBgSrc from '../../../public/images/SidebarPromoAltBg.svg';
import sidebarPromoAltBgLaptopSrc from '../../../public/images/SidebarPromoAltBg-laptop.svg';
import sidebarPromoAltBgMobileSrc from '../../../public/images/SidebarPromoAltBg-mobile.svg';

import { cn } from '../../utils';
import { SidebarPromoAltStyles } from './SidebarPromoAlt.styles';

type SidebarPromoAltVariant = 'desktop' | 'laptop' | 'mobile' | 'responsive';

export interface SidebarPromoAltProps extends HTMLAttributes<HTMLDivElement> {
  balance?: string | number;
  variant?: SidebarPromoAltVariant;
  label?: string | ReactNode;
  labelNumber?: string | ReactNode;
  showLabel?: boolean;
  coinIcon?: ReactNode;
  className?: string;
  href?: string;
  LinkComponent?: ElementType;
}

export const SidebarPromoAlt = ({
  balance: _balance = '2000',
  variant = 'responsive',
  label = 'LUCkY',
  labelNumber = 'SPIN!',
  showLabel: _showLabel = true,
  coinIcon,
  className,
  href,
  LinkComponent = 'a',
  ...divProps
}: SidebarPromoAltProps) => {
  const renderVariant = (v: Exclude<SidebarPromoAltVariant, 'responsive'>) => {
    switch (v) {
      case 'desktop':
        return (
          <div className={cn(SidebarPromoAltStyles.desktop.wrapper)}>
            <div className={cn(SidebarPromoAltStyles.desktop.bg)}>
              <Image alt="img" src={sidebarPromoAltBgSrc} fill />
            </div>

            <div className={cn(SidebarPromoAltStyles.desktop.textSection)}>
              <div className={cn(SidebarPromoAltStyles.desktop.label)}>
                <div className="flex gap-1 text-[22px] font-bold uppercase">
                  <span className="text-yellow-text">{label}</span>
                  <span className="text-white">{labelNumber}</span>
                </div>
              </div>
            </div>

            <div className={cn(SidebarPromoAltStyles.desktop.coinIcon)}>
              {coinIcon}
            </div>
          </div>
        );

      case 'laptop':
        return (
          <div className={cn(SidebarPromoAltStyles.laptop.wrapper)}>
            <div className={cn(SidebarPromoAltStyles.laptop.bg)}>
              <Image alt="img" src={sidebarPromoAltBgLaptopSrc} fill />
            </div>

            <div className={cn(SidebarPromoAltStyles.laptop.textSection)}>
              <div className={cn(SidebarPromoAltStyles.laptop.label)}>
                <div className="text-body-lg flex flex-col items-start font-bold uppercase">
                  <span className="text-yellow-text leading-none">{label}</span>
                  <span className="leading-none text-white">{labelNumber}</span>
                </div>
              </div>
            </div>

            <div className={cn(SidebarPromoAltStyles.laptop.coinIcon)}>
              {coinIcon}
            </div>
          </div>
        );

      case 'mobile':
        return (
          <div className={cn(SidebarPromoAltStyles.mobile.wrapper)}>
            <div className={cn(SidebarPromoAltStyles.mobile.bg)}>
              <Image alt="img" src={sidebarPromoAltBgMobileSrc} fill />
            </div>

            <div className={cn(SidebarPromoAltStyles.mobile.textSection)}>
              <div className={cn(SidebarPromoAltStyles.mobile.label)}>
                <div className="flex flex-col items-center text-[10px] font-bold uppercase">
                  <span className="text-yellow-text leading-none">{label}</span>
                  <span className="leading-none text-white">{labelNumber}</span>
                </div>
              </div>
            </div>

            <div className={cn(SidebarPromoAltStyles.mobile.coinIcon)}>
              {coinIcon}
            </div>
          </div>
        );
    }
  };

  const content =
    variant === 'responsive' ? (
      <>
        <div
          className={cn(
            SidebarPromoAltStyles.mobile.container,
            'lg:hidden',
            className,
          )}
        >
          {renderVariant('mobile')}
        </div>

        <div
          className={cn(
            SidebarPromoAltStyles.laptop.container,
            'hidden lg:block',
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
      <LinkComponent href={href} className={cn('block', className)}>
        {content}
      </LinkComponent>
    );
  }

  return (
    <div className={cn('block', className)} {...divProps}>
      {content}
    </div>
  );
};
