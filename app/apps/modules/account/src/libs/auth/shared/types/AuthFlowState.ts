export const AuthFlowState = {
  form: 'form',
  sending_code: 'sending_code',
  signing_in: 'signing_in',
  registering: 'registering',
  verifying_registration: 'verifying_registration',
  error: 'error',
} as const;

export type AuthFlowState = (typeof AuthFlowState)[keyof typeof AuthFlowState];
