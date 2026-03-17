import { cn, Email, Form, Input, LockPassword, Text } from '@casino/ui';
import { AuthLoginMethod } from '@casino/api';
import { AuthSigningProcessMethod } from '@/libs/auth/shared/types';

export type FieldsProps = {
  signingProcessMethod: AuthSigningProcessMethod;
  loginMethod: AuthLoginMethod;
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
  };
};

export const Fields = ({
  signingProcessMethod,
  loginMethod,
  labels,
  placeholders,
  ariaLabels,
  theme,
}: FieldsProps) => {
  const isEmailMethod = loginMethod === AuthLoginMethod.email;
  const showPasswordField =
    signingProcessMethod === AuthSigningProcessMethod.password;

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
          {isEmailMethod ? (
            <Form.FieldInput
              name={AuthLoginMethod.email}
              placeholder={placeholders.email}
              autoComplete="email"
              prefixElement={<Email className="-mt-1 size-4 sm:size-6" />}
              suffixAriaLabel={ariaLabels.submitEmail}
              inputProps={{ 'data-testid': 'account-auth-email-input' }}
            />
          ) : (
            <Form.PhoneNumberInput
              name="phone"
              countryCodeName="countryCode"
              placeholder={placeholders.phone}
              suffixAriaLabel={ariaLabels.submitPhone}
              data-testid="account-auth-phone-input"
            />
          )}
        </div>

        {showPasswordField && (
          <div className="flex flex-col">
            <Form.FieldInput
              name="password"
              type={Input.Password}
              placeholder={placeholders.password}
              autoComplete="current-password"
              prefixElement={
                <LockPassword className="-mt-1 size-4 sm:size-6" />
              }
              inputProps={{ 'data-testid': 'account-auth-password-input' }}
            />
          </div>
        )}
      </section>
    </>
  );
};
