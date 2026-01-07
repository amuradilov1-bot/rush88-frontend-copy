'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';

import { cn } from '../../utils';
import { tabsListStyles, tabsTriggerStyles } from './Tabs.styles';

type TabsVariants = 'default' | 'image';

type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root> & {
  defaultValue: string;
  variant: TabsVariants;
};

const TabsContext = React.createContext<TabsVariants>('default');

const useTabsVariant = () => {
  const variant = React.useContext(TabsContext);
  if (!variant) {
    throw new Error('Tabs components must be used within <Tabs />');
  }
  return variant;
};

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  TabsProps
>(({ variant, className, ...props }, ref) => (
  <TabsContext.Provider value={variant}>
    <TabsPrimitive.Root
      ref={ref}
      data-variant={variant}
      className={cn(className)}
      {...props}
    />
  </TabsContext.Provider>
));

Tabs.displayName = TabsPrimitive.Root.displayName;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
  const variant = useTabsVariant();

  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(tabsListStyles({ variant }), className)}
      {...props}
    />
  );
});
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => {
  const variant = useTabsVariant();

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(tabsTriggerStyles({ variant }), className)}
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
