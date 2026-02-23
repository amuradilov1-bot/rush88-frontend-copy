'use client';

import { ElementType, useState } from 'react';
import Link from 'next/link';

import { ChevronDown } from '../../icons';

import type { AccordionVariant } from './types/AccordionVariant';
import type { SubMenuItem } from './types/SubMenuItem';

import {
  nestedSubmenuVariants,
  submenuChevronVariants,
  submenuIconVariants,
  submenuItemVariants,
  submenuTextVariants,
} from './SidebarMenuItem.styles';

type SubmenuItemProps<TComponent extends ElementType = typeof Link> = {
  item: SubMenuItem<TComponent>;
  isCollapsed?: boolean;
  defaultLinkComponent?: TComponent;
  variant?: AccordionVariant;
};

export const SubmenuItem = <TComponent extends ElementType = typeof Link>({
  item,
  isCollapsed = false,
  defaultLinkComponent,
  variant = 'lg',
}: SubmenuItemProps<TComponent>) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasSubmenu = !!item.submenu?.length;

  const LinkComponent = (item.as ||
    defaultLinkComponent ||
    Link) as ElementType;

  if (hasSubmenu) {
    return (
      <div className="w-full">
        <button
          type="button"
          className={submenuItemVariants({
            isActive: item.isActive,
            collapsed: isCollapsed,
          })}
          onClick={() => setIsOpen(v => !v)}
          aria-expanded={isOpen}
        >
          <div
            className={submenuIconVariants({
              isActive: item.isActive,
            })}
          >
            {item.icon}
          </div>

          {!isCollapsed && (
            <span className={submenuTextVariants()}>{item.label}</span>
          )}

          {!isCollapsed && (
            <div className={submenuChevronVariants({ isOpen })}>
              <ChevronDown className="h-4 w-4" />
            </div>
          )}
        </button>

        <div className={nestedSubmenuVariants({ isOpen })}>
          {item.submenu?.map((subItem, index) => (
            <SubmenuItem
              key={`${subItem.href}-${subItem.label}-${index}`}
              item={subItem}
              isCollapsed={isCollapsed}
              defaultLinkComponent={defaultLinkComponent}
              variant={variant}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <LinkComponent
        href={item.href}
        className={submenuItemVariants({
          isActive: item.isActive,
          collapsed: isCollapsed,
        })}
        {...(item.linkProps || {})}
      >
        <div
          className={submenuIconVariants({
            isActive: item.isActive,
          })}
        >
          {item.icon}
        </div>

        {!isCollapsed && (
          <span className={submenuTextVariants()}>{item.label}</span>
        )}
      </LinkComponent>
    </div>
  );
};
