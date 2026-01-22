import type { ReactNode } from 'react';
import { ArrowRight, Button, cn, Form, Input, InputGroup } from '@rush88/ui';
import { useFormContext } from 'react-hook-form';

export type FieldInputProps = {
  name: 'email' | 'phone' | 'password';
  placeholder: string;
  autoComplete: string;
  prefixElement: ReactNode;
  canSubmit: boolean;
  suffixAriaLabel?: string;
  type?: (typeof Input)['Password'];
  suffixButtonClassName: string;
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
}: FieldInputProps) => {
  const { register } = useFormContext();
  const inputType = type === Input.Password ? 'password' : undefined;

  return (
    <Form.Field className="mb-0" name={name}>
      {fieldProps => (
        <InputGroup.Root>
          <InputGroup.Addon className="ml-4">{prefixElement}</InputGroup.Addon>
          <InputGroup.Input
            {...register(name)}
            {...fieldProps}
            type={inputType}
            placeholder={placeholder}
            autoComplete={autoComplete}
            variant="auth"
          />
          {canSubmit && (
            <InputGroup.Addon align="inline-end">
              <Button
                type="submit"
                aria-label={suffixAriaLabel}
                className={cn(suffixButtonClassName)}
              >
                <ArrowRight className="size-10" />
              </Button>
            </InputGroup.Addon>
          )}
        </InputGroup.Root>
      )}
    </Form.Field>
  );
};
