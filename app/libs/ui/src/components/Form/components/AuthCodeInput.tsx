'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { Field } from './Field';
import { InputOTP } from '../../InputOTP';
import { ErrorMessageProps } from './Field/ErrorMessage';

type AuthCodeInputProps = {
  name: string;
  label?: string;
  description?: string;
  length?: number;
  className?: string;
  errorVariant?: ErrorMessageProps['variant'];
  'data-testid'?: string;
};

export const AuthCodeInput = ({
  name,
  label,
  description,
  length = 6,
  className,
  errorVariant = 'transparent',
  'data-testid': dataTestId,
}: AuthCodeInputProps) => {
  const { control, formState } = useFormContext();
  const hasError = !!formState.errors[name];

  return (
    <Field
      name={name}
      label={label}
      description={description}
      className={className}
      errorVariant={errorVariant}
    >
      {() => (
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <InputOTP.Root
              maxLength={length}
              value={field.value ?? ''}
              onChange={field.onChange}
              autoFocus
              data-testid={dataTestId}
            >
              <InputOTP.Group>
                {Array.from({ length }).map((_, i) => (
                  <InputOTP.Slot key={i} index={i} error={hasError} />
                ))}
              </InputOTP.Group>
            </InputOTP.Root>
          )}
        />
      )}
    </Field>
  );
};
