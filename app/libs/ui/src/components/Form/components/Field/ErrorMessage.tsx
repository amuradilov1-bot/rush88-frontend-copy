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
      variant="bodySm"
      className={cn(
        'bg-danger-500 text-neutral-0 w-full rounded-b-sm p-1 text-center font-bold',
        className,
      )}
      id={id}
      {...props}
    >
      {body}
    </Text>
  );
};
