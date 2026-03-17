'use client';

import { Google, PostOffice, Telegram, Text, WhatsApp } from '@casino/ui';
import { CommunicationButton } from './CommunicationButton';
import type { CommunicationName } from './types';
import { cn } from '@casino/ui';
import { useCommunicationModal } from './CommunicationModalContext';
import { useTranslation } from 'react-i18next';

type CommunicationButtonsProps = React.ComponentProps<'div'>;

type CommunicationButtonType = {
  name: CommunicationName;
  icon: React.ReactNode;
  isConnected: boolean;
};

const COMMUNICATION_BUTTONS: CommunicationButtonType[] = [
  { name: 'telegram', icon: <Telegram />, isConnected: false },
  { name: 'whatsapp', icon: <WhatsApp />, isConnected: false },
  { name: 'gmail', icon: <Google />, isConnected: false },
  { name: 'email', icon: <PostOffice />, isConnected: true },
];

export const CommunicationButtons = ({
  className,
  ...props
}: CommunicationButtonsProps) => {
  const { setActiveModal } = useCommunicationModal();
  const { t } = useTranslation('info');

  return (
    <div className={cn('flex flex-col gap-2.5', className)} {...props}>
      <Text variant="bodySm" weight="semibold" className="text-brand-text-100">
        {t('preferredCommunication')}
      </Text>

      <div className="grid grid-cols-4 gap-2.5">
        {COMMUNICATION_BUTTONS.map(button => (
          <CommunicationButton
            key={button.name}
            onClick={() => setActiveModal(button.name)}
            isConnected={button.isConnected}
          >
            {button.icon}
          </CommunicationButton>
        ))}
      </div>
    </div>
  );
};
