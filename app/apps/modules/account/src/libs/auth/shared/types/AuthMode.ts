export const AuthMode = {
  signUp: 'signup',
  signIn: 'signin',
} as const;

export type AuthMode = (typeof AuthMode)[keyof typeof AuthMode];
