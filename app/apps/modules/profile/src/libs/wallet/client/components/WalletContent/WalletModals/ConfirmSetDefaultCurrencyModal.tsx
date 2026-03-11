import { useTranslation } from 'react-i18next';
import { ConfirmModalActions } from './ConfirmModalActions';
import { BaseModal } from './BaseModal';
import { useStableModalValue } from './hooks';
import type { BaseModalProps } from './types';

type Props = BaseModalProps & {
  currencyName?: string;
  onConfirm: () => void;
};

export const ConfirmSetDefaultCurrencyModal = ({
  isVisible,
  currencyName,
  onClose,
  onConfirm,
}: Props) => {
  const { t } = useTranslation('wallet');
  const savedName = useStableModalValue(isVisible, currencyName, '');

  return (
    <BaseModal
      isVisible={isVisible}
      onClose={onClose}
      showIcon={false}
      title={t('walletContent.modals.confirmSetDefault.title', {
        name: savedName,
      })}
      data-testid="wallet-confirm-set-default-currency-modal"
    >
      <ConfirmModalActions
        onConfirm={onConfirm}
        onCancel={onClose}
        confirmLabel={t('walletContent.modals.confirmSetDefault.confirm')}
        cancelLabel={t('walletContent.modals.confirmSetDefault.cancel')}
        confirmTestId="wallet-confirm-set-default-currency-modal-confirm-button"
        cancelTestId="wallet-confirm-set-default-currency-modal-cancel-button"
      />
    </BaseModal>
  );
};
