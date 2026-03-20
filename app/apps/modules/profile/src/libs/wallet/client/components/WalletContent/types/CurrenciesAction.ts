import { ActiveCurrency, AvailableCurrency } from '@/libs/wallet/shared/types';
import { CurrenciesActionType } from './CurrenciesActionType';

export type CurrenciesAction =
  | { type: typeof CurrenciesActionType.activateCurrency; id: string }
  | {
      type: typeof CurrenciesActionType.deactivateCurrency;
      currency: ActiveCurrency;
    }
  | {
      type: typeof CurrenciesActionType.revertActivation;
      currency: AvailableCurrency;
    }
  | {
      type: typeof CurrenciesActionType.revertDeactivation;
      currency: ActiveCurrency;
    };
