'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from '../../icons';

import { cn } from '../../utils';
import {
  accordionContent,
  accordionItem,
  accordionTrigger,
} from './Accordion.styles';

type AccordionVariants = 'default' | 'decorated';

type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root> & {
  variant: AccordionVariants;
};

const AccordionContext = React.createContext<AccordionVariants>('default');

const useAccordionVariant = () => {
  return React.useContext(AccordionContext);
};

const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ variant = 'default', className, children, ...props }, ref) => (
  <AccordionContext.Provider value={variant}>
    <AccordionPrimitive.Root
      ref={ref}
      className={cn('w-full', className)}
      {...props}
    >
      {children}
    </AccordionPrimitive.Root>
  </AccordionContext.Provider>
));
Accordion.displayName = 'Accordion';

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => {
  const variant = useAccordionVariant();
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cn(accordionItem({ variant }), className)}
      {...props}
    />
  );
});
AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => {
  const variant = useAccordionVariant();

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn(accordionTrigger({ variant }), className)}
        {...props}
      >
        {children}
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
});
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const variant = useAccordionVariant();
  return (
    <AccordionPrimitive.Content
      ref={ref}
      className={cn(accordionContent({ variant }))}
      {...props}
    >
      <div className={cn('pb-4 pt-0 ', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
});

AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
