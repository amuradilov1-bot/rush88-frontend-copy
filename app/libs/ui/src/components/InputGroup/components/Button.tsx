import type { ButtonProps as RootButtonProps } from '../../Button';
import { Button as RootButton } from '../../Button';
import type { VariantProps } from 'class-variance-authority';
import { inputGroupButtonVariants } from './Button.styles';
import { cn } from '../../../utils';

export type InputGroupButtonProps = Omit<RootButtonProps, 'size'> &
  VariantProps<typeof inputGroupButtonVariants> & {
    buttonSize?: RootButtonProps['size'];
  };

export const Button = ({
  className,
  type = 'button',
  variant,
  size = 'xs',
  buttonSize,
  ...props
}: InputGroupButtonProps) => {
  return (
    <RootButton
      type={type}
      data-size={size}
      variant={variant}
      size={buttonSize}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
};
