import type { ActiveCurrencyMock } from '@/libs/wallet/shared/types';
import type { ActiveModal } from '../types';
import { ModalType } from '../types';
import { RestrictedCurrencyModal } from './RestrictedCurrencyModal';
import { CannotDeactivateCurrencyModal } from './CannotDeactivateCurrencyModal';
import { ConfirmDeactivateCurrencyModal } from './ConfirmDeactivateCurrencyModal';
import { ConfirmActivateCurrencyModal } from './ConfirmActivateCurrencyModal';
import { ConfirmSetDefaultCurrencyModal } from './ConfirmSetDefaultCurrencyModal';
import { SelectNewDefaultCurrencyModal } from './SelectNewDefaultCurrencyModal';

type WalletModalsProps = {
  modal: ActiveModal;
  otherActives: ActiveCurrencyMock[];
  closeModal: () => void;
  handleSelectNewDefaultId: (id: string) => void;
  handleConfirmDeactivate: () => void;
  handleConfirmActivate: () => void;
  handleConfirmSetDefault: () => void;
  handleConfirmSelectNewDefault: () => void;
};

export const WalletModals = ({
  modal,
  otherActives,
  closeModal,
  handleSelectNewDefaultId,
  handleConfirmDeactivate,
  handleConfirmActivate,
  handleConfirmSetDefault,
  handleConfirmSelectNewDefault,
}: WalletModalsProps) => {
  return (
    <>
      <RestrictedCurrencyModal
        isVisible={modal.type === ModalType.restricted}
        closeModal={closeModal}
      />
      <CannotDeactivateCurrencyModal
        isVisible={modal.type === ModalType.cannotDeactivate}
        cannotDeactivateReason={
          modal.type === ModalType.cannotDeactivate
            ? modal.cannotDeactivateReason
            : undefined
        }
        closeModal={closeModal}
      />
      <ConfirmDeactivateCurrencyModal
        isVisible={modal.type === ModalType.confirmDeactivate}
        currency={
          modal.type === ModalType.confirmDeactivate
            ? modal.currency
            : undefined
        }
        closeModal={closeModal}
        handleConfirmDeactivate={handleConfirmDeactivate}
      />
      <ConfirmActivateCurrencyModal
        isVisible={modal.type === ModalType.confirmActivate}
        currencyName={
          modal.type === ModalType.confirmActivate
            ? modal.currencyName
            : undefined
        }
        closeModal={closeModal}
        handleConfirmActivate={handleConfirmActivate}
      />
      <ConfirmSetDefaultCurrencyModal
        isVisible={modal.type === ModalType.confirmSetDefault}
        currencyName={
          modal.type === ModalType.confirmSetDefault
            ? modal.currencyName
            : undefined
        }
        closeModal={closeModal}
        handleConfirmSetDefault={handleConfirmSetDefault}
      />
      <SelectNewDefaultCurrencyModal
        isVisible={modal.type === ModalType.selectNewDefault}
        otherActives={
          modal.type === ModalType.selectNewDefault ? otherActives : undefined
        }
        newDefaultId={
          modal.type === ModalType.selectNewDefault
            ? modal.selectedNewDefaultId
            : null
        }
        closeModal={closeModal}
        handleSelectNewDefaultId={handleSelectNewDefaultId}
        handleConfirmSelectNewDefault={handleConfirmSelectNewDefault}
      />
    </>
  );
};
