export const CannotDeactivateReason = {
  balance: 'balance',
  pending: 'pending',
  compliance: 'compliance',
  wagering: 'wagering',
  defaultOnly: 'default-only',
  defaultHasOthers: 'default-has-others',
} as const;

export type CannotDeactivateReason =
  (typeof CannotDeactivateReason)[keyof typeof CannotDeactivateReason];
