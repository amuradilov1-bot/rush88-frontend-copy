import type { ComponentProps, ReactNode } from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '../../../utils';
import { Button } from '../../Button';
import { Input as BaseInput } from '../../Input';
import { InputGroup } from '../../InputGroup';
import { Field } from './Field';
import { InlineSubmitButton } from './InlineSubmitButton';

type InputGroupInputProps = ComponentProps<typeof InputGroup.Input>;

export type FieldInputProps = {
  name: string;
  placeholder: string;
  autoComplete: string;
  prefixElement: ReactNode;
  suffixAriaLabel?: string;
  type?: typeof BaseInput.Password;
  className?: string;
  inputProps?: InputGroupInputProps;
  buttonProps?: ComponentProps<typeof Button>;
};

export const FieldInput = ({
  name,
  placeholder,
  autoComplete,
  prefixElement,
  suffixAriaLabel,
  type,
  className,
  inputProps,
  buttonProps,
}: FieldInputProps) => {
  const { register, watch, formState } = useFormContext();
  const inputType = type === BaseInput.Password ? 'password' : undefined;

  const canSubmit = Boolean(watch(name) && !formState.errors[name]?.message);

  return (
    <Field className={cn('mb-0', className)} name={name}>
      {fieldProps => (
        <InputGroup.Root>
          <InputGroup.Addon>{prefixElement}</InputGroup.Addon>
          <InputGroup.Input
            {...register(name)}
            type={inputType}
            placeholder={placeholder}
            autoComplete={autoComplete}
            variant="auth"
            {...fieldProps}
            {...inputProps}
          />
          {canSubmit && (
            <InlineSubmitButton
              ariaLabel={suffixAriaLabel}
              buttonProps={buttonProps}
            />
          )}
        </InputGroup.Root>
      )}
    </Field>
  );
};
