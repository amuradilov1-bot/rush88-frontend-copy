import { AuthLoginMethod, OtpSendType } from '@casino/api';

export const getContactValue = (
  loginMethod: AuthLoginMethod,
  values: { phone?: string; email?: string },
): string | undefined => {
  return loginMethod === AuthLoginMethod.phone ? values.phone : values.email;
};

export const getOtpSendType = (loginMethod: AuthLoginMethod): OtpSendType => {
  return loginMethod === AuthLoginMethod.phone
    ? OtpSendType.Sms
    : OtpSendType.Mail;
};

export const getOtpVerifyType = (
  loginMethod: AuthLoginMethod,
): AuthLoginMethod => {
  return loginMethod === AuthLoginMethod.phone
    ? AuthLoginMethod.phone
    : AuthLoginMethod.email;
};

const TRANSLATION_EMAIL_KEY = 'account.form.labels.email';
const TRANSLATION_PHONE_KEY = 'account.form.labels.phone';

export const getContactLabelKey = (loginMethod: AuthLoginMethod): string => {
  return loginMethod === AuthLoginMethod.email
    ? TRANSLATION_EMAIL_KEY
    : TRANSLATION_PHONE_KEY;
};

export const getContactFieldName = (
  loginMethod: AuthLoginMethod,
): AuthLoginMethod => {
  return loginMethod === AuthLoginMethod.phone
    ? AuthLoginMethod.phone
    : AuthLoginMethod.email;
};
