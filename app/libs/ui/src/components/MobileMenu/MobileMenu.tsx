import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils';
import {
  mobileMenuVariants,
  mobileMenuItemVariants,
  MobileMenuVariantsProps,
} from './MobileMenu.styles';

export type MenuItemConfig = {
  icon: ReactNode;
  hoverIcon: ReactNode;
  label: string;
  centered?: boolean;
  badge?: boolean;
};

const MobileMenuItemInternal = ({
  icon,
  label,
  hoverIcon,
  centered = false,
  badge = false,
}: MenuItemConfig) => {
  return (
    <button
      data-slot="mobile-menu-item"
      className={cn(mobileMenuItemVariants({ centered }), 'group')}
    >
      <div className={cn('relative', centered && 'absolute -top-12')}>
        <span className="group-hover:hidden">{icon}</span>
        <span className="hidden group-hover:inline">{hoverIcon}</span>
        {badge && (
          <span className="absolute top-1 right-1 flex h-2 w-2 items-center justify-center rounded-full bg-green-500 px-1 text-xs font-medium text-white" />
        )}
      </div>
      <span className="mt-1 text-xs whitespace-nowrap">{label}</span>
    </button>
  );
};

export type MobileMenuProps = HTMLAttributes<HTMLElement> &
  MobileMenuVariantsProps & {
    menuItems: MenuItemConfig[];
  };

export const MobileMenu = ({
  className,
  position,
  menuItems,
  ...props
}: MobileMenuProps) => {
  return (
    <nav
      data-slot="mobile-menu"
      className={cn(mobileMenuVariants({ position, className }))}
      {...props}
    >
      {menuItems.map((item: MenuItemConfig) => (
        <MobileMenuItemInternal
          key={item.label}
          icon={item.icon}
          hoverIcon={item.hoverIcon}
          label={item.label}
          centered={item.centered}
          badge={item.badge}
        />
      ))}
    </nav>
  );
};
