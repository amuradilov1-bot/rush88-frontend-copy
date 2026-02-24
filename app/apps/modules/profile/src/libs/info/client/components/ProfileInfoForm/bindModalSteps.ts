/**
 * Step IDs for communication bind modals.
 * Each modal uses ENTER_DETAILS + either VERIFICATION (code input) or AUTHORIZATION (e.g. open Telegram).
 */
export const BIND_MODAL_STEPS = {
  ENTER_DETAILS: 'enterDetails',
  VERIFICATION: 'verification',
  AUTHORIZATION: 'authorization',
} as const;

export type BindModalStepId =
  (typeof BIND_MODAL_STEPS)[keyof typeof BIND_MODAL_STEPS];
