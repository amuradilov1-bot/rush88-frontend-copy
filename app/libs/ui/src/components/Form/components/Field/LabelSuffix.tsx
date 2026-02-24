import { Text } from '../../../Text';
import { cn } from '../../../../utils';
import { ComponentProps } from 'react';

type LabelSuffixProps = ComponentProps<'span'>;

export function LabelSuffix({
  className,
  children,
  ...props
}: LabelSuffixProps) {
  return (
    <Text
      as="span"
      variant="bodyXs"
      weight="semibold"
      className={cn('text-brand-text-100 leading-none', className)}
      {...props}
    >
      {children}
    </Text>
  );
}
