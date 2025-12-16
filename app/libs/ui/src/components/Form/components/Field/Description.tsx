import { ComponentProps } from 'react';
import { Text } from '../../../Text';
import { cn } from '../../../../utils';

type DescriptionProps = ComponentProps<'span'>;

export const Description = ({
  children,
  id,
  className,
  ...props
}: DescriptionProps) => {
  return (
    <Text
      as="span"
      variant="bodySm"
      id={id}
      className={cn('text-neutral-600', className)}
      {...props}
    >
      {children}
    </Text>
  );
};
