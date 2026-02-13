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
} from '@rush88/ui';
import { copyToClipboard } from '@rush88/hooks';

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

export function ReferralShare({
  labels = DEFAULT_REFERRAL_SHARE_LABELS,
}: ReferralShareProps) {
  return (
    <Card variant="primary">
      <div className="bg-icon-container-primary flex h-12 w-12 items-center justify-center rounded-full">
        <UserPlus className="text-icon-primary h-6 w-6" />
      </div>

      <section className="mb-4">
        <Text variant={'bodyLg'} className="mb-3 font-extrabold text-white">
          {labels.title}
        </Text>
        <Text
          variant={'bodySm'}
          className="text-secondary mr-20 text-xs font-bold"
        >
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

      <section className="mt-3 flex gap-2">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="border-secondary mb-1 flex h-12 w-12 items-center justify-center rounded-full border-1">
            <Share className="text-icon-primary h-6 w-6" />
          </div>
          <Text variant="bodyXs" className="text-secondary">
            {labels.channels.share}
          </Text>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="border-secondary bg-facebook-primary mb-1 flex h-12 w-12 items-center justify-center rounded-full">
            <Facebook className="h-6 w-6 text-white" />
          </div>
          <Text variant="bodyXs" className="text-secondary">
            {labels.channels.facebook}
          </Text>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="border-secondary bg-whatsapp-primary mb-1 flex h-12 w-12 items-center justify-center rounded-full">
            <WhatsApp className="h-6 w-6 text-white" />
          </div>
          <Text variant="bodyXs" className="text-secondary">
            {labels.channels.whatsapp}
          </Text>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="border-secondary bg-telegram-primary mb-1 flex h-12 w-12 items-center justify-center rounded-full">
            <Telegram className="h-6 w-6 text-white" />
          </div>
          <Text variant="bodyXs" className="text-secondary">
            {labels.channels.telegram}
          </Text>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="border-secondary mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-white">
            <Gmail className="h-6 w-6" />
          </div>
          <Text variant="bodyXs" className="text-secondary">
            {labels.channels.gmail}
          </Text>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="border-secondary bg-gradient-messenger mb-1 flex h-12 w-12 items-center justify-center rounded-full">
            <Messenger className="h-6 w-6 text-white" />
          </div>
          <Text variant="bodyXs" className="text-secondary">
            {labels.channels.messenger}
          </Text>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="border-secondary mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-black">
            <X className="h-6 w-6 text-white" />
          </div>
          <Text variant="bodyXs" className="text-secondary">
            {labels.channels.x}
          </Text>
        </div>
      </section>
    </Card>
  );
}
