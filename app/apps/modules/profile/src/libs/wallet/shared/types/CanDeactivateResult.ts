import { CannotDeactivateReason } from './CannotDeactivateReason';

export type CanDeactivateResult = {
  canDeactivate: boolean;
  cannotDeactivateReason: CannotDeactivateReason | undefined;
};
