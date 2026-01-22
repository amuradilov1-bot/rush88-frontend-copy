import { cn, Email, Input, LockPassword, Text } from '@rush88/ui';
import { FieldInput } from './FieldInput';
import {
  AuthLoginMethod,
  AuthSigningProcessMethod,
} from '../../../shared/types';
import type { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

export type FieldsProps = {
  signingProcessMethod: AuthSigningProcessMethod;
  loginMethod: AuthLoginMethod;
  emailValue: string;
  passwordValue: string;
  emailError?:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<any>>
    | undefined;
  passwordError?:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<any>>
    | undefined;
  labels: {
    email: string;
    phone: string;
    password: string;
  };
  placeholders: {
    email: string;
    phone: string;
    password: string;
  };
  ariaLabels: {
    submitEmail: string;
    submitPhone: string;
  };
  theme: {
    fieldLabelClassName: string;
    fieldSeparatorClassName: string;
    suffixButtonClassName: string;
  };
};

export const Fields = ({
  signingProcessMethod,
  loginMethod,
  emailValue,
  passwordValue,
  emailError,
  passwordError,
  labels,
  placeholders,
  ariaLabels,
  theme,
}: FieldsProps) => {
  const isEmailMethod = loginMethod === AuthLoginMethod.email;
  const canSubmitEmail = isEmailMethod && Boolean(emailValue && !emailError);
  const showPasswordField =
    signingProcessMethod === AuthSigningProcessMethod.password;
  const canSubmitPassword =
    showPasswordField && Boolean(passwordValue && !passwordError);

  const identityField = isEmailMethod
    ? {
        name: AuthLoginMethod.email,
        placeholder: placeholders.email,
        autoComplete: 'email',
        prefixElement: <Email className="-mt-1 size-6" />,
        canSubmit: canSubmitEmail,
        suffixAriaLabel: ariaLabels.submitEmail,
      }
    : {
        name: AuthLoginMethod.phone,
        placeholder: placeholders.phone,
        autoComplete: 'tel',
        prefixElement: <Email className="-mt-1 size-6" />,
        canSubmit: canSubmitEmail,
        suffixAriaLabel: ariaLabels.submitPhone,
      };

  return (
    <>
      <section className="text-center">
        <Text
          variant="bodySm"
          weight="semibold"
          className={cn(theme.fieldLabelClassName)}
        >
          {isEmailMethod ? labels.email : labels.phone}
        </Text>
      </section>

      <span className={cn(theme.fieldSeparatorClassName)} />

      <section className="flex flex-col gap-4">
        <div className="flex flex-col">
          <FieldInput
            {...identityField}
            suffixButtonClassName={theme.suffixButtonClassName}
          />
        </div>

        {showPasswordField && (
          <div className="flex flex-col">
            <FieldInput
              name="password"
              type={Input.Password}
              placeholder={placeholders.password}
              autoComplete="current-password"
              prefixElement={<LockPassword className="-mt-1 size-6" />}
              canSubmit={canSubmitPassword}
              suffixButtonClassName={theme.suffixButtonClassName}
            />
          </div>
        )}
      </section>
    </>
  );
};
