export const CurrenciesActionType = {
  activateCurrency: 'ACTIVATE_CURRENCY',
  deactivateCurrency: 'DEACTIVATE_CURRENCY',
  revertActivation: 'REVERT_ACTIVATION',
  revertDeactivation: 'REVERT_DEACTIVATION',
} as const;

export type CurrenciesActionType =
  (typeof CurrenciesActionType)[keyof typeof CurrenciesActionType];
