'use client';

import React, { useState, ElementType } from 'react';

import {
  submenuItemVariants,
  submenuIconVariants,
  nestedSubmenuVariants,
  submenuTextVariants,
  submenuChevronVariants,
} from './SidebarMenuItemMobile.styles';

import type { AccordionVariant } from './types/AccordionVariant';
import type { SubMenuItemMobile } from './types/SubMenuItem';

import { ChevronDown } from '../../icons';

type SubmenuItemProps<TComponent extends ElementType = 'a'> = {
  item: SubMenuItemMobile<TComponent>;
  isCollapsed?: boolean;
  defaultLinkComponent?: TComponent;
  variant?: AccordionVariant;
};

export const SubmenuItemMobile = <TComponent extends ElementType = 'a'>({
  item,
  isCollapsed = false,
  defaultLinkComponent,
  variant = 'lg',
}: SubmenuItemProps<TComponent>) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasSubmenu = !!item.submenu?.length;

  const handleToggle = (e: React.MouseEvent) => {
    if (hasSubmenu) {
      e.preventDefault();
      setIsOpen(v => !v);
    }
  };

  const LinkComponent = (item.as || defaultLinkComponent || 'a') as ElementType;

  return (
    <div className="w-full">
      <LinkComponent
        href={item.href}
        className={submenuItemVariants({
          isActive: item.isActive,
          collapsed: isCollapsed,
          variant,
        })}
        onClick={handleToggle}
        {...(item.linkProps || {})}
      >
        <div
          className={submenuIconVariants({ isActive: item.isActive, variant })}
        >
          {item.icon}
        </div>

        {!isCollapsed && (
          <span className={submenuTextVariants({ variant })}>{item.label}</span>
        )}

        {hasSubmenu && !isCollapsed && (
          <div className={submenuChevronVariants({ isOpen, variant })}>
            <ChevronDown className="h-4 w-4" />
          </div>
        )}
      </LinkComponent>

      {hasSubmenu && (
        <div className={nestedSubmenuVariants({ isOpen })}>
          {item.submenu!.map((subItem, index) => (
            <SubmenuItemMobile
              key={`${subItem.href}-${subItem.label}-${index}`}
              item={subItem}
              isCollapsed={isCollapsed}
              defaultLinkComponent={defaultLinkComponent}
              variant={variant}
            />
          ))}
        </div>
      )}
    </div>
  );
};
