'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

import { InfoModalLoading } from '../InfoModalLoading';
import { useCommunicationModal } from './CommunicationModalContext';

const BindTelegramModal = dynamic(() =>
  import('./telegram/BindTelegramModal').then(
    module => module.BindTelegramModal,
  ),
);

const BindWhatsappModal = dynamic(() =>
  import('./whatsapp/BindWhatsappModal').then(
    module => module.BindWhatsappModal,
  ),
);

const BindGmailModal = dynamic(() =>
  import('./gmail/BindGmailModal').then(module => module.BindGmailModal),
);

const BindEmailModal = dynamic(() =>
  import('./email/BindEmailModal').then(module => module.BindEmailModal),
);

export const CommunicationBindModals = () => {
  const { activeModal, closeModal } = useCommunicationModal();

  return (
    <Suspense fallback={<InfoModalLoading />}>
      {activeModal === 'telegram' && (
        <BindTelegramModal isVisible onClose={closeModal} />
      )}
      {activeModal === 'whatsapp' && (
        <BindWhatsappModal isVisible onClose={closeModal} />
      )}
      {activeModal === 'gmail' && (
        <BindGmailModal isVisible onClose={closeModal} />
      )}
      {activeModal === 'email' && (
        <BindEmailModal isVisible onClose={closeModal} />
      )}
    </Suspense>
  );
};
