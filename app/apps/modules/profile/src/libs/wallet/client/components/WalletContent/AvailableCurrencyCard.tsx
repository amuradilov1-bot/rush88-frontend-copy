import { SelectCard } from '@rush88/ui';
import { useTranslation } from 'react-i18next';
import { AvailableCurrency, CurrencyStatus } from '@/libs/wallet/shared/types';
import { walletContentStyles } from './WalletContent.styles';

type AvailableCurrencyCardProps = {
  currency: AvailableCurrency;
  onClick: (currency: AvailableCurrency) => void;
};

const getCapabilityLabel = (
  currency: AvailableCurrency,
  t: (key: string) => string,
): string => {
  if (currency.status !== CurrencyStatus.regular) {
    return t('walletContent.labels.unavailable');
  }
  if (currency.canDeposit && currency.canWithdraw) {
    return t('walletContent.labels.depositWithdraw');
  }
  if (currency.canDeposit) {
    return t('walletContent.labels.depositOnly');
  }
  if (currency.canWithdraw) {
    return t('walletContent.labels.withdrawOnly');
  }
  return t('walletContent.labels.unavailable');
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
      value={getCapabilityLabel(currency, t)}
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
