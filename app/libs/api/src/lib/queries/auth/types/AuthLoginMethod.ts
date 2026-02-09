export const AuthLoginMethod = {
  email: 'email',
  phone: 'phone',
} as const;

export type AuthLoginMethod =
  (typeof AuthLoginMethod)[keyof typeof AuthLoginMethod];
