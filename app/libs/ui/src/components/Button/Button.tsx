import { ButtonHTMLAttributes } from 'react';
import { Slot } from '@radix-ui/react-slot';

import { buttonVariants, ButtonVariantsProps } from './Button.styles';
import { cn } from '../../utils';
import {
  PrimaryVectorTop,
  PrimaryVectorBottom,
  SecondaryVectorTop,
  SecondaryVectorBottom,
} from '../../icons';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariantsProps & {
    asChild?: boolean;
    ref?: React.Ref<HTMLButtonElement>;
  };

export const Button = ({
  className,
  variant,
  size,
  fit,
  icon,
  iconPosition,
  vector,
  asChild = false,
  children,
  ...props
}: ButtonProps) => {
  const Component = asChild ? Slot : 'button';

  const TopVector = (() => {
    switch (variant) {
      case 'primary':
        return PrimaryVectorTop;
      case 'secondary':
        return SecondaryVectorTop;
      default:
        return null;
    }
  })();

  const BottomVector = (() => {
    switch (variant) {
      case 'primary':
        return PrimaryVectorBottom;
      case 'secondary':
        return SecondaryVectorBottom;
      default:
        return null;
    }
  })();

  if (vector) {
    return (
      <div className="relative inline-flex flex-col">
        {TopVector && (
          <TopVector className="absolute top-0 left-0 w-full h-auto pointer-events-none" />
        )}
        <Component
          data-slot="button"
          className={cn(
            buttonVariants({
              variant,
              size,
              fit,
              icon,
              iconPosition,
              vector,
              className,
            }),
          )}
          {...props}
        >
          {children}
        </Component>
        {BottomVector && (
          <BottomVector className="absolute bottom-0 left-0 w-full h-auto pointer-events-none px-5" />
        )}
      </div>
    );
  }

  return (
    <Component
      data-slot="button"
      className={cn(
        buttonVariants({
          variant,
          size,
          fit,
          icon,
          iconPosition,
          vector,
          className,
        }),
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
