'use client';

import { createContext, use, useState } from 'react';
import type { CommunicationName } from './types';

type CommunicationModalContextValue = {
  activeModal: CommunicationName | null;
  setActiveModal: (modal: CommunicationName | null) => void;
  closeModal: () => void;
};

const CommunicationModalContext =
  createContext<CommunicationModalContextValue | null>(null);

type CommunicationModalProviderProps = {
  children: React.ReactNode;
};

export const CommunicationModalProvider = ({
  children,
}: CommunicationModalProviderProps) => {
  const [activeModal, setActiveModal] = useState<CommunicationName | null>(
    null,
  );

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <CommunicationModalContext.Provider
      value={{ activeModal, setActiveModal, closeModal }}
    >
      {children}
    </CommunicationModalContext.Provider>
  );
};

export const useCommunicationModal = () => {
  const context = use(CommunicationModalContext);

  if (!context) {
    throw new Error(
      'useCommunicationModal must be used within a CommunicationModalProvider',
    );
  }

  return context;
};
