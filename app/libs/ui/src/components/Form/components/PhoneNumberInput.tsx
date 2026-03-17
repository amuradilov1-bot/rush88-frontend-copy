'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { Field } from './Field';
import { PhoneNumberInput as Base } from '../../PhoneNumberInput';
import { InputGroup } from '../../InputGroup';
import { InlineSubmitButton } from './InlineSubmitButton';
import { cn } from '../../../utils';
import type { ComponentProps } from 'react';
import { fallbackLng } from '@casino/i18n';

type PhoneNumberInputProps = {
  name: string;
  countryCodeName: string;
  placeholder?: string;
  suffixAriaLabel?: string;
  submitButtonProps?: React.ComponentProps<
    typeof InlineSubmitButton
  >['buttonProps'];
  errorVariant?: React.ComponentProps<typeof Field>['errorVariant'];
  className?: string;
  'data-testid'?: string;
} & Omit<ComponentProps<typeof Field>, 'children'>;

export const PhoneNumberInput = ({
  name,
  countryCodeName,
  placeholder,
  suffixAriaLabel,
  submitButtonProps,
  errorVariant,
  className,
  'data-testid': dataTestId,
  ...props
}: PhoneNumberInputProps) => {
  const { control, watch, formState } = useFormContext();

  const canSubmit = Boolean(
    watch(name) && watch(countryCodeName) && !formState.errors[name]?.message,
  );

  return (
    <Field
      name={name}
      className={cn('mb-0', className)}
      errorVariant={errorVariant}
      {...props}
    >
      {() => (
        <InputGroup.Root>
          <Controller
            name={name}
            control={control}
            render={({ field: phoneField }) => (
              <Controller
                name={countryCodeName}
                control={control}
                render={({ field: countryField }) => (
                  <Base
                    value={phoneField.value}
                    countryCode={
                      countryField.value || fallbackLng.toUpperCase()
                    }
                    placeholder={placeholder}
                    onInputChange={phoneField.onChange}
                    onCountryCodeChange={code =>
                      countryField.onChange(code ?? '')
                    }
                    data-testid={dataTestId}
                  />
                )}
              />
            )}
          />
          {canSubmit && (
            <InlineSubmitButton
              ariaLabel={suffixAriaLabel}
              buttonProps={submitButtonProps}
            />
          )}
        </InputGroup.Root>
      )}
    </Field>
  );
};
