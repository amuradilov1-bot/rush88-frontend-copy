export const AuthSigningProcessMethod = {
  password: 'password',
  otp: 'otp',
} as const;

export type AuthSigningProcessMethod =
  (typeof AuthSigningProcessMethod)[keyof typeof AuthSigningProcessMethod];
