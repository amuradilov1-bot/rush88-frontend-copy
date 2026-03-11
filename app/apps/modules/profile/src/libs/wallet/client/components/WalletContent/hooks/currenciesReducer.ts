import {
  ActiveCurrency,
  AvailableCurrency,
  CurrencyGroup,
  CurrencyStatus,
} from '@/libs/wallet/shared/types';

export type WalletCurrenciesState = {
  activeMoney: ActiveCurrency[];
  activeCrypto: ActiveCurrency[];
  availableMoney: AvailableCurrency[];
  availableCrypto: AvailableCurrency[];
};

export type CurrenciesAction =
  | { type: 'ACTIVATE_CURRENCY'; id: string }
  | { type: 'DEACTIVATE_CURRENCY'; currency: ActiveCurrency };

export const currenciesReducer = (
  state: WalletCurrenciesState,
  action: CurrenciesAction,
): WalletCurrenciesState => {
  switch (action.type) {
    case 'ACTIVATE_CURRENCY': {
      const { id } = action;
      const moneyMatch = state.availableMoney.find(
        currency => currency.id === id,
      );
      if (moneyMatch) {
        return {
          ...state,
          availableMoney: state.availableMoney.filter(
            currency => currency.id !== id,
          ),
          activeMoney: [
            ...state.activeMoney,
            {
              id: moneyMatch.id,
              name: moneyMatch.name,
              icon: moneyMatch.icon,
              balance: 0,
              group: CurrencyGroup.money,
              isDefault: false,
              hasPendingTransactions: false,
              isLockedByCompliance: false,
              hasActiveWagering: false,
            },
          ],
        };
      }
      const cryptoMatch = state.availableCrypto.find(
        currency => currency.id === id,
      );
      if (cryptoMatch) {
        return {
          ...state,
          availableCrypto: state.availableCrypto.filter(
            currency => currency.id !== id,
          ),
          activeCrypto: [
            ...state.activeCrypto,
            {
              id: cryptoMatch.id,
              name: cryptoMatch.name,
              icon: cryptoMatch.icon,
              balance: 0,
              group: CurrencyGroup.crypto,
              isDefault: false,
              hasPendingTransactions: false,
              isLockedByCompliance: false,
              hasActiveWagering: false,
            },
          ],
        };
      }
      return state;
    }
    case 'DEACTIVATE_CURRENCY': {
      const { currency } = action;
      const availableEntry: AvailableCurrency = {
        id: currency.id,
        name: currency.name,
        icon: currency.icon,
        canDeposit: true,
        canWithdraw: true,
        group: currency.group,
        isEnabled: false,
        status: CurrencyStatus.regular,
      };
      if (currency.group === CurrencyGroup.money) {
        return {
          ...state,
          activeMoney: state.activeMoney.filter(
            activeCurrency => activeCurrency.id !== currency.id,
          ),
          availableMoney: [...state.availableMoney, availableEntry],
        };
      }
      return {
        ...state,
        activeCrypto: state.activeCrypto.filter(
          activeCurrency => activeCurrency.id !== currency.id,
        ),
        availableCrypto: [...state.availableCrypto, availableEntry],
      };
    }
    default:
      return state;
  }
};
