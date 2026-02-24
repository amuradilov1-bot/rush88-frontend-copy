import { BIND_MODAL_STEPS } from '../bindModalSteps';

export const bindTelegramSteps = {
  enterDetails: BIND_MODAL_STEPS.ENTER_DETAILS,
  authorization: BIND_MODAL_STEPS.AUTHORIZATION,
} as const;

export type BindTelegramStep = keyof typeof bindTelegramSteps;
