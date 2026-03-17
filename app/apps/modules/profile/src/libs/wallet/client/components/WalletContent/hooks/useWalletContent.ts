'use client';
import { useMemo, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from '@casino/ui';
import {
  ActiveCurrency,
  AvailableCardAction,
  AvailableCurrency,
  CannotDeactivateReason,
  DisplayMode,
  FiatCurrency,
} from '@/libs/wallet/shared/types';
import {
  canDeactivateCurrency,
  getAvailableCardAction,
} from '@/libs/wallet/shared/utils';
import { ModalType, ActiveModal } from '../types';
import { currenciesReducer } from './currenciesReducer';

export const useWalletContent = (
  initialMoney: ActiveCurrency[],
  initialCrypto: ActiveCurrency[],
  initialAvailableMoney: AvailableCurrency[],
  initialAvailableCrypto: AvailableCurrency[],
) => {
  const { t, i18n } = useTranslation('wallet');
  const locale = i18n.resolvedLanguage ?? 'en';

  const [currencies, dispatch] = useReducer(currenciesReducer, {
    activeMoney: initialMoney,
    activeCrypto: initialCrypto,
    availableMoney: initialAvailableMoney,
    availableCrypto: initialAvailableCrypto,
  });
  const { activeMoney, activeCrypto, availableMoney, availableCrypto } =
    currencies;

  const [selectedId, setSelectedId] = useState<string>('eur');
  const [modal, setModal] = useState<ActiveModal>({ type: null });
  const [displayMode, setDisplayMode] = useState<DisplayMode>(
    DisplayMode.crypto,
  );
  const [fiatCurrency, setFiatCurrency] = useState<FiatCurrency>(
    FiatCurrency.EUR,
  );

  const closeModal = () => {
    setModal({ type: null });
  };

  const handleAvailableCardClick = (currency: AvailableCurrency) => {
    const action = getAvailableCardAction(currency);
    if (action === AvailableCardAction.restricted) {
      setModal({ type: ModalType.restricted, currencyName: currency.name });
    } else if (action === AvailableCardAction.temporarilyDisabled) {
      toast.warning(t('walletContent.toasts.activationFailed'));
    } else {
      setModal({
        type: ModalType.confirmActivate,
        currencyId: currency.id,
        currencyName: currency.name,
      });
    }
  };

  const handleActiveCardClick = (currency: ActiveCurrency) => {
    setModal({
      type: ModalType.confirmSetDefault,
      currencyId: currency.id,
      currencyName: currency.name,
    });
  };

  const handleActiveToggleOff = (currency: ActiveCurrency) => {
    const allActive = [...activeMoney, ...activeCrypto];
    const others = allActive.filter(
      activeCurrency => activeCurrency.id !== currency.id,
    );
    const effectiveCurrency = {
      ...currency,
      isDefault: currency.id === selectedId,
    };
    const { canDeactivate, cannotDeactivateReason } = canDeactivateCurrency(
      effectiveCurrency,
      others,
    );

    if (!canDeactivate) {
      if (cannotDeactivateReason === CannotDeactivateReason.defaultHasOthers) {
        setModal({
          type: ModalType.selectNewDefault,
          deactivatingId: currency.id,
          selectedNewDefaultId: null,
        });
      } else if (cannotDeactivateReason) {
        setModal({
          type: ModalType.cannotDeactivate,
          cannotDeactivateReason,
        });
      }
    } else {
      setModal({ type: ModalType.confirmDeactivate, currency });
    }
  };

  const handleConfirmDeactivate = () => {
    if (modal.type !== ModalType.confirmDeactivate) return;
    dispatch({ type: 'DEACTIVATE_CURRENCY', currency: modal.currency });
    toast.success(
      t('walletContent.toasts.deactivated', { name: modal.currency.name }),
    );
    closeModal();
  };

  const handleConfirmActivate = () => {
    if (modal.type !== ModalType.confirmActivate) return;
    const { currencyId, currencyName } = modal;
    dispatch({ type: 'ACTIVATE_CURRENCY', id: currencyId });
    toast.success(t('walletContent.toasts.activated', { name: currencyName }));
    closeModal();
  };

  const handleConfirmSetDefault = () => {
    if (modal.type !== ModalType.confirmSetDefault) return;
    const { currencyId, currencyName } = modal;
    setSelectedId(currencyId);
    toast.success(t('walletContent.setAsDefault', { name: currencyName }));
    closeModal();
  };

  const handleSelectNewDefaultId = (id: string) => {
    if (modal.type !== ModalType.selectNewDefault) return;
    setModal({ ...modal, selectedNewDefaultId: id });
  };

  const handleConfirmSelectNewDefault = () => {
    if (modal.type !== ModalType.selectNewDefault) return;
    const { deactivatingId, selectedNewDefaultId } = modal;
    if (!selectedNewDefaultId) return;
    const allActive = [...activeMoney, ...activeCrypto];
    const toDeactivate = allActive.find(
      activeCurrency => activeCurrency.id === deactivatingId,
    );
    if (toDeactivate) {
      setSelectedId(selectedNewDefaultId);
      dispatch({ type: 'DEACTIVATE_CURRENCY', currency: toDeactivate });
      toast.success(
        t('walletContent.toasts.deactivated', { name: toDeactivate.name }),
      );
    }
    closeModal();
  };

  const otherActives = useMemo(
    () =>
      modal.type === ModalType.selectNewDefault
        ? [...activeMoney, ...activeCrypto].filter(
            activeCurrency => activeCurrency.id !== modal.deactivatingId,
          )
        : [],
    [activeMoney, activeCrypto, modal],
  );

  return {
    t,
    locale,
    activeMoney,
    activeCrypto,
    availableMoney,
    availableCrypto,
    selectedId,
    modal,
    otherActives,
    closeModal,
    handleAvailableCardClick,
    handleActiveCardClick,
    handleActiveToggleOff,
    handleConfirmDeactivate,
    handleConfirmActivate,
    handleConfirmSetDefault,
    handleSelectNewDefaultId,
    handleConfirmSelectNewDefault,
    displayMode,
    fiatCurrency,
    setDisplayMode,
    setFiatCurrency,
  };
};
