import { HTMLAttributes, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { cn } from '../../utils';

import { SidebarMenuItemMobile } from '../SidebarMenuItemMobile';

import { SidebarPromo } from '../SidebarPromo/SidebarPromo';
import { SidebarPromoAlt } from '../SidebarPromoAlt/SidebarPromoAlt';

import {
  Close,
  JoinNowIcon,
  LoginIcon,
  LogoutIcon,
  MakeDepositIcon,
  PlayersChatAuthIcon,
} from '../../icons';

import {
  AuthBtnStyles,
  AuthWrapStyles,
  bottomContentStyles,
  collapsedSidebarStyles,
  contentStyles,
  logoutBtnStyles,
  menuSectionStyles,
  promoIconStyles,
  sidebarStyles,
  userLevelBarStyles,
  userLevelBottomLabelsStyles,
  userLevelProgressStyles,
  userLevelStyles,
  userLevelTopLabelsStyles,
} from './MobileSidemenu.styles';

import type { SubMenuItemMobile } from '../SidebarMenuItemMobile';

export type MenuItemRow = {
  icon: React.ReactNode;
  label: string;
  href?: string;
  isActive?: boolean;
  submenu?: SubMenuItemMobile[];
};

export type UserLevelProgress = {
  currentLevelLabel: string;
  nextLevelLabel: string;
  progressPercent: number;
  currentXPLabel: string;
  targetXPLabel: string;
};

export type MobileSidemenuLabels = {
  makeDeposit: string;
  login: string;
  playersChat: string;
  joinNow: string;
  logout: string;
};

type MobileSidemenuProps = HTMLAttributes<HTMLElement> & {
  bottomContent?: ReactNode;
  menuItems?: MenuItemRow[];
  collapsable?: boolean;
  isAuthenticated?: boolean;
  userProgress?: UserLevelProgress;
  labels: MobileSidemenuLabels;
  className?: string;
};

export const MobileSidemenu = ({
  bottomContent,
  menuItems,
  collapsable,
  className,
  isAuthenticated,
  userProgress,
  labels,
  ...props
}: MobileSidemenuProps) => {
  const sidebarClasses = cn(
    collapsable ? collapsedSidebarStyles : sidebarStyles,
    className,
  );

  return (
    <div className={sidebarClasses} {...props}>
      <div className={contentStyles}>
        <div className="absolute top-4 right-6 cursor-pointer">
          <Close />
        </div>

        <div className={AuthWrapStyles}>
          <Link href="/" className={AuthBtnStyles}>
            {isAuthenticated ? (
              <>
                {labels.makeDeposit} <MakeDepositIcon />
              </>
            ) : (
              <>
                {labels.login} <LoginIcon />
              </>
            )}
          </Link>

          <Link href="/" className={AuthBtnStyles}>
            {isAuthenticated ? (
              <>
                {labels.playersChat} <PlayersChatAuthIcon />
              </>
            ) : (
              <>
                {labels.joinNow} <JoinNowIcon />
              </>
            )}
          </Link>
        </div>

        {userProgress && (
          <div className={userLevelStyles}>
            <div className={userLevelTopLabelsStyles}>
              <span>{userProgress.currentLevelLabel}</span>
              <span>{userProgress.nextLevelLabel}</span>
            </div>

            <div className={userLevelBarStyles}>
              <div
                className={userLevelProgressStyles}
                style={{ width: `${userProgress.progressPercent}%` }}
              />
            </div>

            <div className={userLevelBottomLabelsStyles}>
              <span>{userProgress.currentXPLabel}</span>
              <span>{userProgress.targetXPLabel}</span>
            </div>
          </div>
        )}

        {menuItems && menuItems.length > 0 && (
          <div className={menuSectionStyles}>
            {menuItems.map(item => (
              <SidebarMenuItemMobile key={item.label} {...item} show={false} />
            ))}
          </div>
        )}
      </div>

      <div className={cn(promoIconStyles, 'hidden lg:flex')}>
        <SidebarPromo
          variant="responsive"
          href="/"
          balance={2000}
          label="RUSH"
          labelNumber="88"
          coinIcon={
            <Image alt="img" src="/images/SidebarPromoIcon-laptop.png" fill />
          }
          coinIconsmall={
            <Image alt="img" src="/images/SidebarPromoIcon-laptop.png" fill />
          }
        />

        <SidebarPromoAlt
          variant="responsive"
          href="/"
          balance={2000}
          label="LUCkY"
          labelNumber="SPIN!"
          coinIcon={
            <Image
              alt="img"
              src="/images/SidebarPromoAlt.png"
              width={90}
              height={70}
            />
          }
        />
      </div>

      {bottomContent && (
        <div className={cn(bottomContentStyles, 'hidden lg:flex')}>
          {bottomContent}
        </div>
      )}

      {isAuthenticated && (
        <Link href="/" className={logoutBtnStyles}>
          <LogoutIcon />
          {labels.logout}
        </Link>
      )}
    </div>
  );
};
