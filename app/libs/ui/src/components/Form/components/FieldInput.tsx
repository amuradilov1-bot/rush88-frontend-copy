import type { ComponentProps, ReactNode } from 'react';
import { useFormContext } from 'react-hook-form';
import { ArrowRight } from '../../../icons';
import { cn } from '../../../utils';
import { Button } from '../../Button';
import { Input as BaseInput } from '../../Input';
import { InputGroup } from '../../InputGroup';
import { Field } from './Field';

type InputGroupInputProps = ComponentProps<typeof InputGroup.Input>;

export type FieldInputProps = {
  name: string;
  placeholder: string;
  autoComplete: string;
  prefixElement: ReactNode;
  canSubmit: boolean;
  suffixAriaLabel?: string;
  type?: typeof BaseInput.Password;
  suffixButtonClassName: string;
  className?: string;
  inputProps?: InputGroupInputProps;
  buttonProps?: ComponentProps<typeof Button>;
};

export const FieldInput = ({
  name,
  placeholder,
  autoComplete,
  prefixElement,
  canSubmit,
  suffixAriaLabel,
  type,
  suffixButtonClassName,
  className,
  inputProps,
  buttonProps,
}: FieldInputProps) => {
  const { register } = useFormContext();
  const inputType = type === BaseInput.Password ? 'password' : undefined;

  return (
    <Field className={cn('mb-0', className)} name={name}>
      {fieldProps => (
        <InputGroup.Root>
          {/* TODO: Find out why the styles are not applied correctly when used this component in some other app */}
          <InputGroup.Addon className="ml-4">{prefixElement}</InputGroup.Addon>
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
            <InputGroup.Addon align="inline-end">
              <Button
                type="submit"
                aria-label={suffixAriaLabel}
                className={cn(
                  'h-full w-[50px] rounded-l-none bg-[#233D68] px-0 py-0',
                  suffixButtonClassName,
                )}
                {...buttonProps}
              >
                <ArrowRight className="size-10" />
              </Button>
            </InputGroup.Addon>
          )}
        </InputGroup.Root>
      )}
    </Field>
  );
};
