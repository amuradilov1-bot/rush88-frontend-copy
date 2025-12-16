import { ComponentProps } from 'react';
import { Text } from '../../../Text';
import { cn } from '../../../../utils';

export type ErrorMessageProps = ComponentProps<'p'> & {
  id: string;
  message?: string;
};

export const ErrorMessage = ({
  id,
  message,
  children,
  className,
  ...props
}: ErrorMessageProps) => {
  const body = message ?? children;

  if (!body) return null;

  return (
    <Text
      variant="bodyXs"
      className={cn(
        'bg-danger-500 w-full rounded-b-sm text-center text-neutral-0 p-1',
        className,
      )}
      id={id}
      {...props}
    >
      {body}
    </Text>
  );
};
