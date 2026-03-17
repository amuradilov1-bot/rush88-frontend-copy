'use client';

import { Button, Text } from '@casino/ui';
import { useTranslation } from 'react-i18next';

type ProfileInfoErrorProps = {
  message?: string;
};

export const ProfileInfoError = ({ message }: ProfileInfoErrorProps) => {
  const { t } = useTranslation('info');

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="mx-auto flex flex-col items-center px-4 py-6">
      <Text variant="heading2xl" className="mb-5 text-center text-white">
        {t('errorTitle')}
      </Text>
      <Text variant="bodyMd" className="mb-10 text-center text-white">
        {message ?? t('errorMessage')}
      </Text>
      <Button variant="primary" size="md" onClick={handleRetry}>
        {t('errorRetry')}
      </Button>
    </div>
  );
};
