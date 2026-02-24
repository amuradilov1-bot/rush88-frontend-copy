import { ComponentProps } from 'react';
import { VariantProps } from 'class-variance-authority';
import { Text } from '../../../Text';
import { cn } from '../../../../utils';
import { errorMessageVariants } from './ErrorMessage.styles';

export type ErrorMessageProps = ComponentProps<'p'> &
  VariantProps<typeof errorMessageVariants> & {
    id: string;
    message?: string;
  };

export const ErrorMessage = ({
  id,
  message,
  variant = 'default',
  children,
  className,
  ...props
}: ErrorMessageProps) => {
  const body = message ?? children;

  if (!body) return null;

  return (
    <Text
      variant={variant === 'snackbar' ? 'bodyXs' : 'bodySm'}
      className={cn(errorMessageVariants({ variant }), className)}
      id={id}
      {...props}
    >
      {body}
    </Text>
  );
};
