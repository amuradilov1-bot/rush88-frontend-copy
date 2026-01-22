import type { ComponentProps } from 'react';
import { cn } from '../../../utils';

export type InputGroupTextProps = ComponentProps<'span'>;

export const Text = ({ className, ...props }: InputGroupTextProps) => {
  return (
    <span
      className={cn(
        "text-muted-foreground flex items-center gap-2 text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
};
