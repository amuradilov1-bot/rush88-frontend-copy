import { SelectCard } from '@casino/ui';
import { formatNumber } from '@casino/utils';
import { useTranslation } from 'react-i18next';
import { ConfirmModalActions } from './ConfirmModalActions';
import { useStableModalValue } from './hooks';
import type { ActiveCurrency } from '@/libs/wallet/shared/types';
import type { BaseModalProps } from './types';
import { BaseModal } from './BaseModal';

type Props = BaseModalProps & {
  otherActives?: ActiveCurrency[];
  newDefaultId: string | null;
  onSelectNewDefaultId: (id: string) => void;
  onConfirm: () => void;
};

export const SelectNewDefaultCurrencyModal = ({
  isVisible,
  otherActives,
  newDefaultId,
  onClose,
  onSelectNewDefaultId,
  onConfirm,
}: Props) => {
  const { t, i18n } = useTranslation('wallet');
  const locale = i18n.resolvedLanguage ?? 'en';
  const savedOtherActives = useStableModalValue(isVisible, otherActives, []);

  return (
    <BaseModal
      isVisible={isVisible}
      title={t('walletContent.modals.selectNewDefault.title')}
      onClose={onClose}
      showIcon={false}
      data-testid="wallet-select-new-default-currency-modal"
    >
      <div className="mt-2 flex flex-col gap-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {savedOtherActives.map(otherActivity => (
            <SelectCard
              key={otherActivity.id}
              icon={otherActivity.icon}
              text={otherActivity.name}
              value={formatNumber(otherActivity.balance, locale, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
              active={newDefaultId === otherActivity.id}
              onClick={() => onSelectNewDefaultId(otherActivity.id)}
              data-testid={`wallet-select-new-default-card-${otherActivity.id}`}
            />
          ))}
        </div>
        <ConfirmModalActions
          onConfirm={onConfirm}
          onCancel={onClose}
          confirmLabel={t('walletContent.modals.selectNewDefault.confirm')}
          cancelLabel={t('walletContent.modals.selectNewDefault.cancel')}
          confirmDisabled={newDefaultId === null}
          confirmTestId="wallet-select-new-default-currency-modal-confirm-button"
          cancelTestId="wallet-select-new-default-currency-modal-cancel-button"
        />
      </div>
    </BaseModal>
  );
};
