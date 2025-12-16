import { ComponentProps } from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';

import { TextVariantProps, textVariants } from '../Text';
import { cn } from '../../utils';

export type LabelProps = ComponentProps<typeof LabelPrimitive.Root> & {
  variant?: TextVariantProps['variant'];
};

export const Label = ({ className, variant, ...props }: LabelProps) => {
  const textVariant = variant ?? 'bodyMd';

  return (
    <LabelPrimitive.Root
      className={cn(
        textVariants({ variant: textVariant, weight: 'semibold' }),
        'text-neutral-0 peer-disabled:cursor-not-allowed',
        className,
      )}
      {...props}
    ></LabelPrimitive.Root>
  );
};
