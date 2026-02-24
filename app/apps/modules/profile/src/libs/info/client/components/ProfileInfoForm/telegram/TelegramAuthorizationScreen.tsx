'use client';

import { Button, Text } from '@rush88/ui';
import { useCommunicationModal } from '../CommunicationModalContext';
import { useTranslation } from 'react-i18next';

type TelegramAuthorizationScreenProps = {
  onOpenTelegram: () => void;
};

export const TelegramAuthorizationScreen = ({
  onOpenTelegram,
}: TelegramAuthorizationScreenProps) => {
  const { closeModal } = useCommunicationModal();
  const { t } = useTranslation('info');

  return (
    <>
      <Text variant="bodySm" className="text-white">
        {t('telegramAuthorizationDescription')}
      </Text>

      <div className="mt-2 flex items-center justify-center gap-6">
        <Button type="button" onClick={onOpenTelegram}>
          {t('openTelegram')}
        </Button>
        <Button type="button" variant="secondary" onClick={closeModal}>
          {t('cancel')}
        </Button>
      </div>
    </>
  );
};
