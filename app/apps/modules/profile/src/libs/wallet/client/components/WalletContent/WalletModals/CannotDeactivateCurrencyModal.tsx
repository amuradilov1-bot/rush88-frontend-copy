import { useTranslation } from 'react-i18next';
import { CannotDeactivateReason } from '@/libs/wallet/shared/types';
import { BaseModal } from './BaseModal';
import { ConfirmModalActions } from './ConfirmModalActions';
import { useStableModalValue } from './hooks';
import type { BaseModalProps } from './types';

type Props = BaseModalProps & {
  cannotDeactivateReason?: CannotDeactivateReason;
};

const getCannotDeactivateDescriptionKey = (
  cannotDeactivateReason?: Props['cannotDeactivateReason'],
) => {
  const reasonToTranslationKey: Partial<
    Record<CannotDeactivateReason, string>
  > = {
    [CannotDeactivateReason.defaultOnly]:
      'walletContent.modals.cannotDeactivate.descriptionDefaultOnly',
    [CannotDeactivateReason.wagering]:
      'walletContent.modals.cannotDeactivate.descriptionWagering',
    [CannotDeactivateReason.balance]:
      'walletContent.modals.cannotDeactivate.descriptionBalance',
    [CannotDeactivateReason.pending]:
      'walletContent.modals.cannotDeactivate.descriptionPending',
    [CannotDeactivateReason.compliance]:
      'walletContent.modals.cannotDeactivate.descriptionCompliance',
  };

  return (
    reasonToTranslationKey[
      cannotDeactivateReason ?? CannotDeactivateReason.defaultOnly
    ] ?? 'walletContent.modals.cannotDeactivate.description'
  );
};

export const CannotDeactivateCurrencyModal = ({
  isVisible,
  cannotDeactivateReason,
  closeModal,
}: Props) => {
  const { t } = useTranslation('wallet');
  const savedReason = useStableModalValue(
    isVisible,
    cannotDeactivateReason,
    CannotDeactivateReason.defaultOnly,
  );

  return (
    <BaseModal
      isVisible={isVisible}
      closeModal={closeModal}
      title={t('walletContent.modals.cannotDeactivate.title')}
      description={t(getCannotDeactivateDescriptionKey(savedReason))}
      data-testid="wallet-cannot-deactivate-currency-modal"
    >
      <ConfirmModalActions
        onConfirm={closeModal}
        confirmLabel={t('walletContent.modals.cannotDeactivate.confirm')}
        confirmTestId="wallet-cannot-deactivate-currency-modal-confirm-button"
      />
    </BaseModal>
  );
};
