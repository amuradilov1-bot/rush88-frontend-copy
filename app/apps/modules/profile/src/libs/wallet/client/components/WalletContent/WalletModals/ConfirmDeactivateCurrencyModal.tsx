import { useTranslation } from 'react-i18next';
import { ConfirmModalActions } from './ConfirmModalActions';
import { BaseModal } from './BaseModal';
import { useStableModalValue } from './hooks';
import type { ActiveCurrency } from '@/libs/wallet/shared/types';
import type { BaseModalProps } from './types';

type Props = BaseModalProps & {
  currency?: ActiveCurrency | null;
  onConfirm: () => void;
};

export const ConfirmDeactivateCurrencyModal = ({
  isVisible,
  currency,
  onClose,
  onConfirm,
}: Props) => {
  const { t } = useTranslation('wallet');
  const savedCurrency = useStableModalValue<ActiveCurrency | null>(
    isVisible,
    currency,
    null,
  );

  return (
    <BaseModal
      isVisible={isVisible}
      onClose={onClose}
      showIcon={false}
      title={t('walletContent.modals.confirmDeactivate.title', {
        name: savedCurrency?.name,
      })}
      data-testid="wallet-confirm-deactivate-currency-modal"
    >
      <ConfirmModalActions
        onConfirm={onConfirm}
        onCancel={onClose}
        confirmLabel={t('walletContent.modals.confirmDeactivate.confirm')}
        cancelLabel={t('walletContent.modals.confirmDeactivate.cancel')}
        confirmTestId="wallet-confirm-deactivate-currency-modal-confirm-button"
        cancelTestId="wallet-confirm-deactivate-currency-modal-cancel-button"
      />
    </BaseModal>
  );
};
