'use client';

import React, { useState, ElementType, ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import {
  menuItemVariants,
  accordionMenuBgVariants,
  iconVariants,
  labelVariants,
  chevronVariants,
  submenuVariants,
  tooltipVariants,
} from './SidebarMenuItem.styles';
import { AccordionVariant } from './types/AccordionVariant';
import type { SubMenuItem, SubMenuGroup } from './types/SubMenuItem';
import { SubmenuItem } from './SubmenuItem';
import { CasinoMenuBgIcon, ChevronDown } from '../../icons';

export type AccordionMenuProps<TComponent extends ElementType = typeof Link> = {
  icon: React.ReactNode;
  label: string;
  href?: string;
  submenuGroups?: SubMenuGroup<TComponent>[];
  submenu?: SubMenuItem<TComponent>[];
  isCollapsed?: boolean;
  isActive?: boolean;
  defaultOpen?: boolean;
  as?: TComponent;
  variant?: AccordionVariant;
  linkProps?: Omit<
    ComponentPropsWithoutRef<TComponent>,
    'href' | 'className' | 'onClick'
  >;
};

export const SidebarMenuItem = <TComponent extends ElementType = typeof Link>({
  icon,
  label,
  href,
  submenuGroups,
  submenu,
  isCollapsed = false,
  isActive = false,
  defaultOpen = false,
  as,
  linkProps,
  variant = 'lg',
}: AccordionMenuProps<TComponent>) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const hasSubmenu =
    (submenu?.length ?? 0) > 0 || (submenuGroups?.length ?? 0) > 0;

  const LinkComponent = (as || Link) as ElementType;

  const menuContent = (
    <>
      <div className="z-10 flex items-center gap-3">
        <div className={iconVariants({ isActive })}>{icon}</div>
        <span
          className={labelVariants({
            isActive,
            collapsed: isCollapsed,
          })}
        >
          {label}
        </span>
      </div>

      {hasSubmenu && !isCollapsed && (
        <div className={chevronVariants({ isActive, isOpen })}>
          <ChevronDown />
        </div>
      )}

      {isCollapsed && <div className={tooltipVariants}>{label}</div>}
    </>
  );

  return (
    <div className="w-full">
      {href ? (
        <LinkComponent
          href={href}
          className={menuItemVariants({ collapsed: isCollapsed })}
          {...(linkProps || {})}
        >
          {menuContent}
        </LinkComponent>
      ) : (
        <button
          type="button"
          className={menuItemVariants({ collapsed: isCollapsed })}
          onClick={() => {
            if (hasSubmenu) setIsOpen(v => !v);
          }}
          aria-expanded={hasSubmenu ? isOpen : undefined}
        >
          <CasinoMenuBgIcon
            className={accordionMenuBgVariants({
              collapsed: isCollapsed,
            })}
          />
          {menuContent}
        </button>
      )}

      {hasSubmenu && (
        <div className={submenuVariants({ isOpen })}>
          {submenuGroups?.map((group, groupIndex) => (
            <div key={groupIndex} className="w-full">
              {group.title && !isCollapsed && (
                <div className="px-4 pt-3 pb-2 text-xs font-bold text-white/60 uppercase">
                  {group.title}
                </div>
              )}

              {group.items.map((item, index) => (
                <SubmenuItem
                  key={`${item.href}-${item.label}-${index}`}
                  item={item}
                  isCollapsed={isCollapsed}
                  defaultLinkComponent={as}
                  variant={variant}
                />
              ))}

              {groupIndex !== (submenuGroups?.length ?? 0) - 1 && (
                <div className="my-1 h-0.5 rounded-sm bg-[#253E5A]" />
              )}
            </div>
          ))}

          {!submenuGroups &&
            submenu?.map((item, index) => (
              <SubmenuItem
                key={`${item.href}-${item.label}-${index}`}
                item={item}
                isCollapsed={isCollapsed}
                defaultLinkComponent={as}
                variant={variant}
              />
            ))}
        </div>
      )}
    </div>
  );
};
