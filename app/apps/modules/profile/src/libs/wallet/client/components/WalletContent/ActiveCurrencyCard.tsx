import { SelectCard } from '@rush88/ui';
import { formatNumber } from '@rush88/utils';
import { useTranslation } from 'react-i18next';
import { ActiveCurrencyMock } from '@/libs/wallet/shared/types';

type ActiveCurrencyCardProps = {
  currency: ActiveCurrencyMock;
  selectedId: string;
  fractionDigits: number;
  onCardClick: (currency: ActiveCurrencyMock) => void;
  onToggleOff: (currency: ActiveCurrencyMock) => void;
};

export const ActiveCurrencyCard = ({
  currency,
  selectedId,
  fractionDigits,
  onCardClick,
  onToggleOff,
}: ActiveCurrencyCardProps) => {
  const { t, i18n } = useTranslation('wallet');
  const locale = i18n.resolvedLanguage ?? 'en';

  const isActive = selectedId === currency.id;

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
      value={formatNumber(currency.balance, locale, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      })}
      data-testid={`wallet-active-currency-card-${currency.id}`}
    />
  );
};
