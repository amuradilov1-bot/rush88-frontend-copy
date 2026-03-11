import type { ActiveCurrency } from '@/libs/wallet/shared/types';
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
  otherActives: ActiveCurrency[];
  onClose: () => void;
  onSelectNewDefaultId: (id: string) => void;
  onConfirmDeactivate: () => void;
  onConfirmActivate: () => void;
  onConfirmSetDefault: () => void;
  onConfirmSelectNewDefault: () => void;
};

export const WalletModals = ({
  modal,
  otherActives,
  onClose,
  onSelectNewDefaultId,
  onConfirmDeactivate,
  onConfirmActivate,
  onConfirmSetDefault,
  onConfirmSelectNewDefault,
}: WalletModalsProps) => {
  return (
    <>
      <RestrictedCurrencyModal
        isVisible={modal.type === ModalType.restricted}
        onClose={onClose}
      />
      <CannotDeactivateCurrencyModal
        isVisible={modal.type === ModalType.cannotDeactivate}
        cannotDeactivateReason={
          modal.type === ModalType.cannotDeactivate
            ? modal.cannotDeactivateReason
            : undefined
        }
        onClose={onClose}
      />
      <ConfirmDeactivateCurrencyModal
        isVisible={modal.type === ModalType.confirmDeactivate}
        currency={
          modal.type === ModalType.confirmDeactivate
            ? modal.currency
            : undefined
        }
        onClose={onClose}
        onConfirm={onConfirmDeactivate}
      />
      <ConfirmActivateCurrencyModal
        isVisible={modal.type === ModalType.confirmActivate}
        currencyName={
          modal.type === ModalType.confirmActivate
            ? modal.currencyName
            : undefined
        }
        onClose={onClose}
        onConfirm={onConfirmActivate}
      />
      <ConfirmSetDefaultCurrencyModal
        isVisible={modal.type === ModalType.confirmSetDefault}
        currencyName={
          modal.type === ModalType.confirmSetDefault
            ? modal.currencyName
            : undefined
        }
        onClose={onClose}
        onConfirm={onConfirmSetDefault}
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
        onClose={onClose}
        onSelectNewDefaultId={onSelectNewDefaultId}
        onConfirm={onConfirmSelectNewDefault}
      />
    </>
  );
};
