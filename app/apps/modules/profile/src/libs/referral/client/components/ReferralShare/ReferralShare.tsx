'use client';

import {
  Text,
  Card,
  UserPlus,
  InputGroup,
  Copy,
  Facebook,
  WhatsApp,
  Gmail,
  Telegram,
  Messenger,
  Share,
  X,
} from '@casino/ui';
import { copyToClipboard } from '@casino/hooks';

// @TODO: Move it to a structured data source when backend is ready to provide real values.
const exampleCode = 'cb5436044fb61bb4';
const exampleReferralLink = 'UQDawWes55kHDygu39fE_FdTU31l4';

export type ReferralShareLabels = {
  title: string;
  description: string;
  codeLabel: string;
  codePlaceholder: string;
  referralLinkLabel: string;
  referralLinkPlaceholder: string;
  copyAriaLabel: string;
  channels: {
    share: string;
    facebook: string;
    whatsapp: string;
    telegram: string;
    gmail: string;
    messenger: string;
    x: string;
  };
};

export const DEFAULT_REFERRAL_SHARE_LABELS: ReferralShareLabels = {
  title: 'Your Referral',
  description:
    'Invite friends, and earn on every dollar wagered! Unlock up to 25% theoretical revenue share! Just copy your unique link and spread the word!',
  codeLabel: 'Your Code',
  codePlaceholder: 'Your code',
  referralLinkLabel: 'Referral Link',
  referralLinkPlaceholder: 'Referral link',
  copyAriaLabel: 'Copy',
  channels: {
    share: 'Share',
    facebook: 'Facebook',
    whatsapp: 'Whatsapp',
    telegram: 'Telegram',
    gmail: 'Gmail',
    messenger: 'Messenger',
    x: 'X.com',
  },
};

type ReferralShareProps = {
  labels?: ReferralShareLabels;
};

export const ReferralShare = ({
  labels = DEFAULT_REFERRAL_SHARE_LABELS,
}: ReferralShareProps) => {
  const channels = [
    {
      label: labels.channels.share,
      icon: Share,
      border: true,
      iconColorClass: 'text-icon-primary',
    },
    {
      label: labels.channels.facebook,
      icon: Facebook,
      bgClass: 'bg-facebook-primary',
      border: false,
      iconColorClass: 'text-white',
    },
    {
      label: labels.channels.whatsapp,
      icon: WhatsApp,
      bgClass: 'bg-whatsapp-primary',
      border: false,
      iconColorClass: 'text-white',
    },
    {
      label: labels.channels.telegram,
      icon: Telegram,
      bgClass: 'bg-telegram-primary',
      border: false,
      iconColorClass: 'text-white',
    },
    {
      label: labels.channels.gmail,
      icon: Gmail,
      bgClass: 'bg-white',
      border: true,
      iconColorClass: 'text-black',
    },
    {
      label: labels.channels.messenger,
      icon: Messenger,
      bgClass: 'bg-gradient-messenger',
      border: false,
      iconColorClass: 'text-white',
    },
    {
      label: labels.channels.x,
      icon: X,
      bgClass: 'bg-black',
      border: true,
      iconColorClass: 'text-white',
    },
  ];

  return (
    <Card variant="primary">
      <div className="bg-icon-container-primary flex h-12 w-12 items-center justify-center rounded-full">
        <UserPlus className="text-icon-primary h-6 w-6" />
      </div>

      <section className="mb-4">
        <Text variant={'bodyLg'} className="mb-3 font-extrabold text-white">
          {labels.title}
        </Text>
        <Text variant={'bodySm'} className="text-secondary text-xs font-bold">
          {labels.description}
        </Text>
      </section>

      <section>
        <Text variant={'bodyXs'} className="text-secondary mb-2 font-bold">
          {labels.codeLabel}
        </Text>

        <InputGroup.Root className="bg-icon-container-primary rounded-lg">
          <InputGroup.Input
            className="bg-icon-container-primary rounded-lg"
            inputContainerClassName="bg-icon-container-primary border-0 rounded-lg ml-2"
            placeholder={labels.codePlaceholder}
            value={exampleCode}
          />
          <InputGroup.Addon align="inline-end">
            <InputGroup.Button
              aria-label={labels.copyAriaLabel}
              size="icon-sm"
              className="hover:bg-referral-copy-button active:bg-referral-copy-button bg-referral-copy-button mr-1 h-7 w-7"
              onClick={() => void copyToClipboard(exampleCode)}
            >
              <Copy className="text-secondary" />
            </InputGroup.Button>
          </InputGroup.Addon>
        </InputGroup.Root>
      </section>

      <section>
        <Text variant={'bodyXs'} className="text-secondary mb-2 font-bold">
          {labels.referralLinkLabel}
        </Text>

        <InputGroup.Root className="bg-icon-container-primary rounded-lg">
          <InputGroup.Input
            className="bg-icon-container-primary rounded-lg"
            inputContainerClassName="bg-icon-container-primary border-0 rounded-lg ml-2"
            placeholder={labels.referralLinkPlaceholder}
            value={exampleReferralLink}
          />
          <InputGroup.Addon align="inline-end">
            <InputGroup.Button
              aria-label={labels.copyAriaLabel}
              size="icon-sm"
              className="hover:bg-referral-copy-button active:bg-referral-copy-button bg-referral-copy-button mr-1 h-7 w-7"
              onClick={() => void copyToClipboard(exampleReferralLink)}
            >
              <Copy className="text-secondary" />
            </InputGroup.Button>
          </InputGroup.Addon>
        </InputGroup.Root>
      </section>

      <section className="mt-3 flex justify-between gap-2">
        {channels.map((channel, index) => {
          const Icon = channel.icon;
          return (
            <div
              key={index}
              className="flex cursor-pointer flex-col items-center justify-center text-center"
            >
              <div
                className={`${
                  channel.border ? 'border-secondary border' : ''
                } mb-1 flex h-12 w-12 items-center justify-center rounded-full ${channel.bgClass}`}
              >
                <Icon className={`h-6 w-6 ${channel.iconColorClass}`} />
              </div>
              <Text variant="bodyXs" className="text-secondary">
                {channel.label}
              </Text>
            </div>
          );
        })}
      </section>
    </Card>
  );
};
