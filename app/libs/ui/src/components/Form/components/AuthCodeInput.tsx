'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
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
};

export const AuthCodeInput = ({
  name,
  label,
  description,
  length = 6,
  className,
  errorVariant = 'transparent',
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
              pattern={REGEXP_ONLY_DIGITS}
              value={field.value ?? ''}
              onChange={field.onChange}
              autoFocus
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
