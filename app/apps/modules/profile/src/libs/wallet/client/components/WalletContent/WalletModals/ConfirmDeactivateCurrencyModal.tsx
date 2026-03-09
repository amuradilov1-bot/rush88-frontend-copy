import { useTranslation } from 'react-i18next';
import { ConfirmModalActions } from './ConfirmModalActions';
import { BaseModal } from './BaseModal';
import { useStableModalValue } from './hooks';
import type { ActiveCurrencyMock } from '@/libs/wallet/shared/types';
import type { BaseModalProps } from './types';

type Props = BaseModalProps & {
  currency?: ActiveCurrencyMock | null;
  handleConfirmDeactivate: () => void;
};

export const ConfirmDeactivateCurrencyModal = ({
  isVisible,
  currency,
  closeModal,
  handleConfirmDeactivate,
}: Props) => {
  const { t } = useTranslation('wallet');
  const savedCurrency = useStableModalValue<ActiveCurrencyMock | null>(
    isVisible,
    currency,
    null,
  );

  return (
    <BaseModal
      isVisible={isVisible}
      closeModal={closeModal}
      showIcon={false}
      title={t('walletContent.modals.confirmDeactivate.title', {
        name: savedCurrency?.name,
      })}
      data-testid="wallet-confirm-deactivate-currency-modal"
    >
      <ConfirmModalActions
        onConfirm={handleConfirmDeactivate}
        onCancel={closeModal}
        confirmLabel={t('walletContent.modals.confirmDeactivate.confirm')}
        cancelLabel={t('walletContent.modals.confirmDeactivate.cancel')}
        confirmTestId="wallet-confirm-deactivate-currency-modal-confirm-button"
        cancelTestId="wallet-confirm-deactivate-currency-modal-cancel-button"
      />
    </BaseModal>
  );
};
