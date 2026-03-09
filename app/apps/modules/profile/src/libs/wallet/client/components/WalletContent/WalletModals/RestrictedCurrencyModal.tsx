import { useTranslation } from 'react-i18next';
import { BaseModal } from './BaseModal';
import { ConfirmModalActions } from './ConfirmModalActions';
import type { BaseModalProps } from './types';

export const RestrictedCurrencyModal = ({
  isVisible,
  closeModal,
}: BaseModalProps) => {
  const { t } = useTranslation('wallet');

  return (
    <BaseModal
      isVisible={isVisible}
      closeModal={closeModal}
      title={t('walletContent.modals.restricted.title')}
      description={t('walletContent.modals.restricted.description')}
      data-testid="wallet-restricted-currency-modal"
    >
      <ConfirmModalActions
        onConfirm={closeModal}
        confirmLabel={t('walletContent.modals.restricted.confirm')}
        confirmTestId="wallet-restricted-currency-modal-confirm-button"
      />
    </BaseModal>
  );
};
