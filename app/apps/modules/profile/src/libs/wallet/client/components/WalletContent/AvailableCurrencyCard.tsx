import { SelectCard } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import { AvailableCurrency, CurrencyStatus } from '@/libs/wallet/shared/types';
import { walletContentStyles } from './WalletContent.styles';

type AvailableCurrencyCardProps = {
  currency: AvailableCurrency;
  onClick: (currency: AvailableCurrency) => void;
};

export const AvailableCurrencyCard = ({
  currency,
  onClick,
}: AvailableCurrencyCardProps) => {
  const { t } = useTranslation('wallet');

  return (
    <SelectCard
      icon={currency.icon}
      text={currency.name}
      value={t('walletContent.activeMethods', {
        count: currency.activeMethods,
      })}
      label={
        currency.status === CurrencyStatus.restricted
          ? t('walletContent.labels.unavailable')
          : undefined
      }
      onClick={() => onClick(currency)}
      onToggle={() => onClick(currency)}
      toggleChecked={false}
      className={
        currency.status === CurrencyStatus.restricted
          ? 'cursor-not-allowed opacity-50'
          : undefined
      }
      valueClassName={
        walletContentStyles.otherAvailableCurrencies.valueClassName
      }
      data-testid={`wallet-available-currency-card-${currency.id}`}
    />
  );
};
