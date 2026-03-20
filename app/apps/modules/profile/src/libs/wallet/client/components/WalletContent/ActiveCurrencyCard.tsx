import { SelectCard } from '@casino/ui';
import { formatNumber } from '@casino/utils';
import { useTranslation } from 'react-i18next';
import { useGetCurrencyExchangeQuery } from '@casino/api';
import {
  ActiveCurrency,
  CurrencyGroup,
  DisplayMode,
  FiatCurrency,
} from '@/libs/wallet/shared/types';

type ActiveCurrencyCardProps = {
  currency: ActiveCurrency;
  selectedId: string;
  fractionDigits: number;
  displayMode?: DisplayMode;
  fiatCurrency?: FiatCurrency;
  onCardClick: (currency: ActiveCurrency) => void;
  onToggleOff: (currency: ActiveCurrency) => void;
};

export const ActiveCurrencyCard = ({
  currency,
  selectedId,
  fractionDigits,
  onCardClick,
  onToggleOff,
  displayMode = DisplayMode.crypto,
  fiatCurrency = FiatCurrency.EUR,
}: ActiveCurrencyCardProps) => {
  const { t, i18n } = useTranslation('wallet');
  const locale = i18n.resolvedLanguage ?? 'en';

  const isActive = selectedId === currency.id;

  const isCrypto = currency.group === CurrencyGroup.crypto;
  const showFiat = displayMode === DisplayMode.fiat && isCrypto;
  const { data: exchangeResponse } = useGetCurrencyExchangeQuery({
    request: {
      params: { from: currency.name, to: fiatCurrency },
    },
    query: {
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  });
  const rate = parseFloat(exchangeResponse?.data[0]?.exchange ?? '');
  const converted =
    showFiat && exchangeResponse && !isNaN(rate)
      ? rate * currency.balance
      : null;
  const displayBalance = converted !== null ? converted : currency.balance;
  const displayFractionDigits =
    showFiat && converted !== null ? 2 : fractionDigits;

  return (
    <SelectCard
      withActiveStatus
      label={isActive ? t('walletContent.activeLabel') : undefined}
      active={isActive}
      onClick={() => onCardClick(currency)}
      onToggle={() => onToggleOff(currency)}
      toggleChecked
      icon={currency.icon}
      text={currency.name}
      value={formatNumber(displayBalance, locale, {
        minimumFractionDigits: displayFractionDigits,
        maximumFractionDigits: displayFractionDigits,
      })}
      data-testid={`wallet-active-currency-card-${currency.id}`}
    />
  );
};
