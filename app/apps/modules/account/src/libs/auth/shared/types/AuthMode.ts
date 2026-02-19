export const AuthMode = {
  signUp: 'signup',
  signIn: 'signin',
  logout: 'logout',
} as const;

export type AuthMode = (typeof AuthMode)[keyof typeof AuthMode];
