import {
  AvailableCurrency,
  CurrencyGroup,
  CurrencyStatus,
} from '@/libs/wallet/shared/types';
import {
  WalletCurrenciesState,
  CurrenciesAction,
  CurrenciesActionType,
} from '../types';

// TODO: Instead of using reducer we should manage state thrugh react query once the backend API requests are working fine
export const currenciesReducer = (
  state: WalletCurrenciesState,
  action: CurrenciesAction,
): WalletCurrenciesState => {
  switch (action.type) {
    case CurrenciesActionType.activateCurrency: {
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
    case CurrenciesActionType.deactivateCurrency: {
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
    case CurrenciesActionType.revertActivation: {
      const { currency } = action;
      if (currency.group === CurrencyGroup.money) {
        return {
          ...state,
          activeMoney: state.activeMoney.filter(
            activeCurrency => activeCurrency.id !== currency.id,
          ),
          availableMoney: [...state.availableMoney, currency],
        };
      }
      return {
        ...state,
        activeCrypto: state.activeCrypto.filter(
          activeCurrency => activeCurrency.id !== currency.id,
        ),
        availableCrypto: [...state.availableCrypto, currency],
      };
    }
    case CurrenciesActionType.revertDeactivation: {
      const { currency } = action;
      if (currency.group === CurrencyGroup.money) {
        return {
          ...state,
          availableMoney: state.availableMoney.filter(
            availableCurrency => availableCurrency.id !== currency.id,
          ),
          activeMoney: [...state.activeMoney, currency],
        };
      }
      return {
        ...state,
        availableCrypto: state.availableCrypto.filter(
          availableCurrency => availableCurrency.id !== currency.id,
        ),
        activeCrypto: [...state.activeCrypto, currency],
      };
    }
    default:
      return state;
  }
};
