'use client';
import { useMemo, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from '@casino/ui';
import { useUpdateWalletByCurrencyMutation } from '@casino/api';
import {
  ActiveCurrency,
  AvailableCardAction,
  AvailableCurrency,
  CannotDeactivateReason,
  DisplayMode,
  FiatCurrency,
} from '@/libs/wallet/shared/types';
import { FIAT_CURRENCIES } from '@/libs/wallet/shared';
import {
  canDeactivateCurrency,
  getAvailableCardAction,
} from '@/libs/wallet/shared/utils';
import { ModalType, ActiveModal, CurrenciesActionType } from '../types';
import { currenciesReducer } from '../reducers/currenciesReducer';

export const useWalletContent = (
  initialMoney: ActiveCurrency[],
  initialCrypto: ActiveCurrency[],
  initialAvailableMoney: AvailableCurrency[],
  initialAvailableCrypto: AvailableCurrency[],
) => {
  const { t, i18n } = useTranslation('wallet');
  const locale = i18n.resolvedLanguage ?? 'en';

  const { mutate: updateWalletByCurrency } =
    useUpdateWalletByCurrencyMutation();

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
    FIAT_CURRENCIES[0],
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
    const { currency } = modal;
    closeModal();
    dispatch({ type: CurrenciesActionType.deactivateCurrency, currency });
    updateWalletByCurrency(
      { id: currency.id, state: false },
      {
        onSuccess: () =>
          toast.success(
            t('walletContent.toasts.deactivated', { name: currency.name }),
          ),
        onError: () => {
          dispatch({ type: CurrenciesActionType.revertDeactivation, currency });
          toast.error(t('walletContent.toasts.deactivationFailed'));
        },
      },
    );
  };

  const handleConfirmActivate = () => {
    if (modal.type !== ModalType.confirmActivate) return;
    const { currencyId, currencyName } = modal;
    const originalAvailableCurrency = [
      ...availableMoney,
      ...availableCrypto,
    ].find(availableCurrency => availableCurrency.id === currencyId);
    closeModal();
    dispatch({ type: CurrenciesActionType.activateCurrency, id: currencyId });
    updateWalletByCurrency(
      { id: currencyId, state: true },
      {
        onSuccess: () =>
          toast.success(
            t('walletContent.toasts.activated', { name: currencyName }),
          ),
        onError: () => {
          if (originalAvailableCurrency) {
            dispatch({
              type: CurrenciesActionType.revertActivation,
              currency: originalAvailableCurrency,
            });
          }
          toast.error(t('walletContent.toasts.activationFailed'));
        },
      },
    );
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
      const prevSelectedId = selectedId;
      closeModal();
      setSelectedId(selectedNewDefaultId);
      dispatch({
        type: CurrenciesActionType.deactivateCurrency,
        currency: toDeactivate,
      });
      updateWalletByCurrency(
        { id: toDeactivate.id, state: false },
        {
          onSuccess: () =>
            toast.success(
              t('walletContent.toasts.deactivated', {
                name: toDeactivate.name,
              }),
            ),
          onError: () => {
            dispatch({
              type: CurrenciesActionType.revertDeactivation,
              currency: toDeactivate,
            });
            setSelectedId(prevSelectedId);
            toast.error(t('walletContent.toasts.deactivationFailed'));
          },
        },
      );
    } else {
      closeModal();
    }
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
