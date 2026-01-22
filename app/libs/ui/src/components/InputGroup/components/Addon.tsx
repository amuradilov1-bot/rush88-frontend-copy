import type { ComponentProps } from 'react';
import { VariantProps } from 'class-variance-authority';
import { inputGroupAddonVariants } from './Addon.styles';
import { cn } from '../../../utils';

export type InputGroupAddonProps = ComponentProps<'div'> &
  VariantProps<typeof inputGroupAddonVariants>;

export const Addon = ({
  className,
  align = 'inline-start',
  ...props
}: InputGroupAddonProps) => {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={e => {
        if ((e.target as HTMLElement).closest('button')) {
          return;
        }
        e.currentTarget.parentElement?.querySelector('input')?.focus();
      }}
      {...props}
    />
  );
};
