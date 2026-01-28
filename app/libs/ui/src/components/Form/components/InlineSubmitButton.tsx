import type { ComponentProps } from 'react';
import { ArrowRight } from '../../../icons';
import { cn } from '../../../utils';
import { Button } from '../../Button';
import { InputGroup } from '../../InputGroup';

type InlineSubmitButtonProps = {
  ariaLabel?: string;
  buttonProps?: ComponentProps<typeof Button>;
};

export const InlineSubmitButton = ({
  ariaLabel,
  buttonProps,
}: InlineSubmitButtonProps) => (
  <InputGroup.Addon align="inline-end">
    <Button
      type="submit"
      aria-label={ariaLabel}
      className={cn(
        'bg-brand-background-100 hover:bg-brand-background-100-hover h-full w-[50px] rounded-l-none px-0 py-0',
      )}
      {...buttonProps}
    >
      <ArrowRight className="size-10" />
    </Button>
  </InputGroup.Addon>
);
