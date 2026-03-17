'use client';

import { useState } from 'react';
import { Telegram, Form } from '@casino/ui';
import type { ModalProps } from '@casino/ui';
import { InfoModal } from '../../InfoModal';
import { TelegramBindForm } from './TelegramBindForm';
import { TelegramAuthorizationScreen } from './TelegramAuthorizationScreen';
import {
  createBindTelegramSchema,
  type BindTelegramSchema,
} from './bindTelegramSchema';
import { type BindTelegramStep } from './bindTelegramSteps';
import { useTranslation } from 'react-i18next';

export const BindTelegramModal = (props: ModalProps) => {
  const [step, setStep] = useState<BindTelegramStep>('enterDetails');
  const { t } = useTranslation('info');
  const bindTelegramSchema = createBindTelegramSchema(t);

  const form = Form.useForm<BindTelegramSchema>({
    zodSchema: bindTelegramSchema,
  });

  const handleSubmitDetails = () => {
    setStep('authorization');
  };

  const handleOpenTelegram = () => {
    /** @TODO Implement backend integration */
    console.log('open telegram');
  };

  const stepContent: Record<BindTelegramStep, React.ReactNode> = {
    enterDetails: (
      <TelegramBindForm form={form} onSubmit={handleSubmitDetails} />
    ),
    authorization: (
      <TelegramAuthorizationScreen onOpenTelegram={handleOpenTelegram} />
    ),
  };

  return (
    <InfoModal title={t('bindTelegramTitle')} icon={<Telegram />} {...props}>
      {stepContent[step]}
    </InfoModal>
  );
};
