'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';

import { cn } from '../../utils';
import { tabsListStyles, tabsTriggerStyles } from './Tabs.styles';

type TabsVariants = 'default' | 'image' | 'dark' | 'theme';
type TabsDirection = 'horizontal' | 'vertical';

type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root> & {
  variant: TabsVariants;
  direction?: TabsDirection;
};

const TabsContext = React.createContext<{
  variant: TabsVariants;
  direction: TabsDirection;
}>({
  variant: 'default',
  direction: 'horizontal',
});

const useTabsVariant = () => React.useContext(TabsContext);

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  TabsProps
>(({ variant, direction = 'horizontal', className, ...props }, ref) => (
  <TabsContext.Provider value={{ variant, direction }}>
    <TabsPrimitive.Root
      orientation={direction}
      ref={ref}
      data-variant={variant}
      className={cn(className)}
      {...props}
    />
  </TabsContext.Provider>
));

Tabs.displayName = TabsPrimitive.Root.displayName;

type TabsListProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TabsListProps
>(({ className, ...props }, ref) => {
  const { variant, direction } = useTabsVariant();

  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(tabsListStyles({ variant, direction }), className)}
      {...props}
    />
  );
});
TabsList.displayName = TabsPrimitive.List.displayName;

type TabsTriggerProps = React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.Trigger
> & {
  activeTabClassName?: string;
};

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(({ className, activeTabClassName, ...props }, ref) => {
  const { variant } = useTabsVariant();

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        tabsTriggerStyles({ variant }),
        activeTabClassName,
        className,
      )}
      {...props}
    />
  );
});
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content ref={ref} className={className} {...props} />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
