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
  <InputGroup.Addon className="m-0! p-0" align="inline-end">
    <Button
      type="submit"
      aria-label={ariaLabel}
      className={cn(
        'bg-brand-background-100 hover:bg-brand-background-100-hover h-9 w-[42px] rounded-l-none px-0 py-0 sm:h-10.5 sm:w-[50px]',
      )}
      {...buttonProps}
    >
      <ArrowRight className="size-8 sm:size-10" />
    </Button>
  </InputGroup.Addon>
);
