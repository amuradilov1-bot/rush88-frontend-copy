'use client';

import React, { useState, ElementType, ComponentPropsWithoutRef } from 'react';
import {
  menuItemVariants,
  accordionMenuBgVariants,
  iconVariants,
  labelVariants,
  chevronVariants,
  submenuVariants,
  tooltipVariants,
  menuItemVariantsWraper,
} from './SidebarMenuItemMobile.styles';
import { AccordionVariant } from './types/AccordionVariant';
import type {
  SubMenuItemMobile,
  SubMenuGroupMobile,
} from './types/SubMenuItem';
import { SubmenuItemMobile } from './SubmenuItem';
import { CasinoMenuBgIcon, ChevronDown } from '../../icons';

export type PolymorphicLinkProps<TComponent extends ElementType = 'a'> = {
  as?: TComponent;
} & ComponentPropsWithoutRef<TComponent>;

export type AccordionMenuPropsMobile<TComponent extends ElementType = 'a'> = {
  icon: React.ReactNode;
  label: string;
  href?: string;
  submenuGroups?: SubMenuGroupMobile<TComponent>[];
  submenu?: SubMenuItemMobile<TComponent>[];
  isCollapsed?: boolean;
  isActive?: boolean;
  defaultOpen?: boolean;
  as?: TComponent;
  variant?: AccordionVariant;
  linkProps?: Omit<
    ComponentPropsWithoutRef<TComponent>,
    'href' | 'className' | 'onClick'
  >;
  show: boolean;
};

export const SidebarMenuItemMobile = <C extends ElementType = 'a'>({
  show,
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
}: AccordionMenuPropsMobile<C>) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const hasSubmenu =
    (submenu?.length ?? 0) > 0 || (submenuGroups?.length ?? 0) > 0;

  const handleToggle = () => {
    if (hasSubmenu) setIsOpen(v => !v);
  };

  const handleMainClick = (e: React.MouseEvent) => {
    if (hasSubmenu) {
      e.preventDefault();
      handleToggle();
    }
  };

  const menuContent = (
    <>
      <div className="z-10 flex items-center gap-3">
        <div className={iconVariants({ isActive, variant })}>{icon}</div>
        <span
          className={labelVariants({
            isActive,
            collapsed: isCollapsed,
            variant,
          })}
        >
          {label}
        </span>
      </div>

      {hasSubmenu && !isCollapsed && (
        <div className={chevronVariants({ isActive, isOpen, variant })}>
          <ChevronDown />
        </div>
      )}

      {isCollapsed && <div className={tooltipVariants()}>{label}</div>}
    </>
  );

  const commonProps = {
    className: menuItemVariants({ collapsed: isCollapsed, variant }),
    onClick: handleMainClick,
    role: hasSubmenu ? ('button' as const) : undefined,
    'aria-expanded': hasSubmenu ? isOpen : undefined,
  };

  const LinkComponent = (as || 'a') as ElementType;

  return (
    <div
      className={menuItemVariantsWraper({
        collapsed: isCollapsed,
        open: isOpen,
      })}
    >
      {href ? (
        <LinkComponent href={href} {...commonProps} {...(linkProps || {})}>
          {menuContent}
        </LinkComponent>
      ) : (
        <div {...commonProps}>
          <CasinoMenuBgIcon
            show={show}
            className={accordionMenuBgVariants({
              collapsed: isCollapsed,
              variant,
            })}
          />
          {menuContent}
        </div>
      )}

      {hasSubmenu && (
        <div className={submenuVariants({ isOpen, variant })}>
          {submenuGroups?.map((group, groupIndex) => (
            <div key={groupIndex} className="w-full">
              {group.title && !isCollapsed && (
                <div className="px-4 pt-3 pb-2 text-xs font-bold text-white/60 uppercase">
                  {group.title}
                </div>
              )}

              {group.items.map((item, index) => (
                <SubmenuItemMobile
                  key={`${item.href}-${item.label}-${index}`}
                  item={item}
                  isCollapsed={isCollapsed}
                  defaultLinkComponent={as}
                  variant={variant}
                />
              ))}

              {groupIndex !== submenuGroups.length - 1 && (
                <div className="bg-mobilemenu-bg h-1" />
              )}
            </div>
          ))}

          {!submenuGroups &&
            submenu?.map((item, index) => (
              <SubmenuItemMobile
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
