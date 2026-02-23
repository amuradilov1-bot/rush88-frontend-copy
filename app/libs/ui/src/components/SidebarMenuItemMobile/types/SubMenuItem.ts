import type { ComponentPropsWithoutRef, ElementType } from 'react';

export type SubMenuItemMobile<C extends ElementType = 'a'> = {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
  submenu?: SubMenuItemMobile<C>[];
  as?: C;
  linkProps?: Omit<
    ComponentPropsWithoutRef<C>,
    'href' | 'className' | 'onClick'
  >;
};

export type SubMenuGroupMobile<C extends ElementType = 'a'> = {
  title?: string;
  items: SubMenuItemMobile<C>[];
};
