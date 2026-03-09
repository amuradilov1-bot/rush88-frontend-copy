export const ModalType = {
  restricted: 'restricted',
  cannotDeactivate: 'cannot-deactivate',
  confirmActivate: 'confirm-activate',
  confirmSetDefault: 'confirm-set-default',
  selectNewDefault: 'select-new-default',
  confirmDeactivate: 'confirm-deactivate',
} as const;

export type ModalType = (typeof ModalType)[keyof typeof ModalType];
