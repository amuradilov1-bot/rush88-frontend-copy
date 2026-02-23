import type { ComponentPropsWithoutRef, ElementType } from 'react';
import type Link from 'next/link';

export type SubMenuItem<TComponent extends ElementType = typeof Link> = {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
  submenu?: SubMenuItem<TComponent>[];
  as?: TComponent;
  linkProps?: Omit<
    ComponentPropsWithoutRef<TComponent>,
    'href' | 'className' | 'onClick'
  >;
};

export type SubMenuGroup<C extends ElementType = typeof Link> = {
  title?: string;
  items: SubMenuItem<C>[];
};
