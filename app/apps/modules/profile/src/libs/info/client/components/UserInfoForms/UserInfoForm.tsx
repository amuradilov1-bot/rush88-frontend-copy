'use client';

import { cn, Form } from '@rush88/ui';
import type { FieldValues, UseFormReturn } from 'react-hook-form';

import { VerificationButton } from './VerificationButton';

type UserInfoFormVerification = {
  isVerified: boolean;
  onClick: () => void;
  label: string;
  verifiedLabel: string;
};

type UserInfoFormProps<T extends FieldValues = FieldValues> = {
  form: UseFormReturn<T>;
  onSubmit?: (data: T) => void;
  children: React.ReactNode;
  submitLabel?: React.ReactNode;
  submitClassName?: string;
  verification?: UserInfoFormVerification;
};

export const UserInfoForm = <T extends FieldValues = FieldValues>({
  form,
  onSubmit = formData => {
    console.log(formData);
  },
  children,
  submitLabel,
  submitClassName,
  verification,
}: UserInfoFormProps<T>) => {
  const shouldShowActions = Boolean(submitLabel) || verification != null;

  return (
    <Form.Provider
      form={form}
      onSubmit={onSubmit}
      className="flex w-full flex-col md:flex-row md:items-end md:gap-3"
    >
      {children}
      {shouldShowActions && (
        <div className="flex flex-col items-center justify-center md:flex-row md:items-end md:gap-3">
          {submitLabel != null && (
            <Form.Submit
              className={cn(
                submitClassName,
                'h-10.5 w-full max-md:mt-6 md:mb-4 md:w-24',
              )}
            >
              {submitLabel}
            </Form.Submit>
          )}
          {verification != null && (
            <VerificationButton
              isVerified={verification.isVerified}
              onClick={verification.onClick}
              label={verification.label}
              verifiedLabel={verification.verifiedLabel}
            />
          )}
        </div>
      )}
    </Form.Provider>
  );
};
