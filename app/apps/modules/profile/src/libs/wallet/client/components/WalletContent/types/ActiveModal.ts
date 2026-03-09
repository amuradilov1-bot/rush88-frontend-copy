import {
  ActiveCurrencyMock,
  CannotDeactivateReason,
} from '@/libs/wallet/shared/types';
import { ModalType } from './ModalType';

export type ActiveModal =
  | { type: null }
  | { type: typeof ModalType.restricted; currencyName: string }
  | {
      type: typeof ModalType.cannotDeactivate;
      cannotDeactivateReason: CannotDeactivateReason;
    }
  | {
      type: typeof ModalType.confirmActivate;
      currencyId: string;
      currencyName: string;
    }
  | {
      type: typeof ModalType.confirmSetDefault;
      currencyId: string;
      currencyName: string;
    }
  | {
      type: typeof ModalType.selectNewDefault;
      deactivatingId: string;
      selectedNewDefaultId: string | null;
    }
  | { type: typeof ModalType.confirmDeactivate; currency: ActiveCurrencyMock };
