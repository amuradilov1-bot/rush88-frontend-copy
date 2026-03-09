import {
  AvailableCurrency,
  AvailableCardAction,
  CurrencyStatus,
} from '@/libs/wallet/shared/types';

const STATUS_TO_ACTION: Record<CurrencyStatus, AvailableCardAction> = {
  [CurrencyStatus.restricted]: AvailableCardAction.restricted,
  [CurrencyStatus.temporarilyDisabled]: AvailableCardAction.temporarilyDisabled,
  [CurrencyStatus.regular]: AvailableCardAction.activate,
};

export const getAvailableCardAction = (
  currency: AvailableCurrency,
): AvailableCardAction => STATUS_TO_ACTION[currency.status];
