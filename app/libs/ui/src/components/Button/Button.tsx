import { ButtonHTMLAttributes } from 'react';
import { Slot } from '@radix-ui/react-slot';

import { buttonVariants, ButtonVariantsProps } from './Button.styles';
import { cn } from '../../utils';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariantsProps & {
    asChild?: boolean;
  };

export const Button = ({
  className,
  variant,
  size,
  fit,
  asChild = false,
  ...props
}: ButtonProps) => {
  const Component = asChild ? Slot : 'button';

  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size, fit, className }))}
      {...props}
    />
  );
};
