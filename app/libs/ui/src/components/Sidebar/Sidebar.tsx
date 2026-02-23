'use client';

import { HTMLAttributes, ReactNode } from 'react';

import {
  bottomContentStyles,
  contentStyles,
  menuSectionStyles,
  promoIconStyles,
  sidebarStyles,
} from './Sidebar.styles';

import { cn } from '../../utils/cn';
import { SidebarMenuItem, type SubMenuItem } from '../../index';

export type MenuGroup = { items: SubMenuItem[] };

export type MenuItem = {
  icon: ReactNode;
  label: string;
  href?: string;
  isActive?: boolean;
  submenu?: SubMenuItem[];
  submenuGroups?: MenuGroup[];
};

type SidebarProps = HTMLAttributes<HTMLDivElement> & {
  topContent?: ReactNode;
  bottomContent?: ReactNode;
  promoContent?: ReactNode;
  menuItems: MenuItem[];
  className?: string;
};

export const Sidebar = ({
  topContent,
  bottomContent,
  promoContent,
  menuItems,
  className,
  ...props
}: SidebarProps) => {
  const sidebarClasses = cn(sidebarStyles, className);

  return (
    <div className={sidebarClasses} {...props}>
      <div className={contentStyles}>
        {topContent && <div>{topContent}</div>}

        {menuItems?.length > 0 && (
          <div className={menuSectionStyles}>
            {menuItems.map((item, index) => (
              <SidebarMenuItem
                key={`${item.href ?? 'nohref'}-${item.label}-${index}`}
                {...item}
              />
            ))}
          </div>
        )}
      </div>

      <div className={promoIconStyles}>
        {promoContent && <div className={promoIconStyles}>{promoContent}</div>}
      </div>

      {bottomContent && (
        <div className={bottomContentStyles}>{bottomContent}</div>
      )}
    </div>
  );
};
