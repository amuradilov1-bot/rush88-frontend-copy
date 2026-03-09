import { useTranslation } from 'react-i18next';
import { ConfirmModalActions } from './ConfirmModalActions';
import { BaseModal } from './BaseModal';
import { useStableModalValue } from './hooks';
import type { BaseModalProps } from './types';

type Props = BaseModalProps & {
  currencyName?: string;
  handleConfirmActivate: () => void;
};

export const ConfirmActivateCurrencyModal = ({
  isVisible,
  currencyName,
  closeModal,
  handleConfirmActivate,
}: Props) => {
  const { t } = useTranslation('wallet');
  const savedName = useStableModalValue(isVisible, currencyName, '');

  return (
    <BaseModal
      isVisible={isVisible}
      closeModal={closeModal}
      showIcon={false}
      title={t('walletContent.modals.confirmActivate.title', {
        name: savedName,
      })}
      data-testid="wallet-confirm-activate-currency-modal"
    >
      <ConfirmModalActions
        onConfirm={handleConfirmActivate}
        onCancel={closeModal}
        confirmLabel={t('walletContent.modals.confirmActivate.confirm')}
        cancelLabel={t('walletContent.modals.confirmActivate.cancel')}
        confirmTestId="wallet-confirm-activate-currency-modal-confirm-button"
        cancelTestId="wallet-confirm-activate-currency-modal-cancel-button"
      />
    </BaseModal>
  );
};
