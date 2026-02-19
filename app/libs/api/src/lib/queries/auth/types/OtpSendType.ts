export const OtpSendType = {
  Sms: 'Sms',
  Mail: 'Mail',
} as const;

export type OtpSendType = (typeof OtpSendType)[keyof typeof OtpSendType];
