import {
  ReferralShare,
  type ReferralShareLabels,
} from '@/libs/referral/client/components/ReferralShare/ReferralShare';
import { getTranslation } from '@/libs/i18n/getTranslation';

export default async function ReferralPage() {
  const { t } = await getTranslation(['common']);

  const labels: ReferralShareLabels = {
    title: t('profile.referralShare.title', { defaultValue: 'Your Referral' }),
    description: t('profile.referralShare.description', {
      defaultValue:
        'Invite friends, and earn on every dollar wagered! Unlock up to 25% theoretical revenue share! Just copy your unique link and spread the word!',
    }),
    codeLabel: t('profile.referralShare.codeLabel', {
      defaultValue: 'Your Code',
    }),
    codePlaceholder: t('profile.referralShare.codePlaceholder', {
      defaultValue: 'Your code',
    }),
    referralLinkLabel: t('profile.referralShare.referralLinkLabel', {
      defaultValue: 'Referral Link',
    }),
    referralLinkPlaceholder: t(
      'profile.referralShare.referralLinkPlaceholder',
      {
        defaultValue: 'Referral link',
      },
    ),
    copyAriaLabel: t('profile.referralShare.copyAriaLabel', {
      defaultValue: 'Copy',
    }),
    channels: {
      share: t('profile.referralShare.channels.share', {
        defaultValue: 'Share',
      }),
      facebook: t('profile.referralShare.channels.facebook', {
        defaultValue: 'Facebook',
      }),
      whatsapp: t('profile.referralShare.channels.whatsapp', {
        defaultValue: 'Whatsapp',
      }),
      telegram: t('profile.referralShare.channels.telegram', {
        defaultValue: 'Telegram',
      }),
      gmail: t('profile.referralShare.channels.gmail', {
        defaultValue: 'Gmail',
      }),
      messenger: t('profile.referralShare.channels.messenger', {
        defaultValue: 'Messenger',
      }),
      x: t('profile.referralShare.channels.x', {
        defaultValue: 'X.com',
      }),
    },
  };

  return (
    <div className="flex">
      <div className="max-w-lg">
        <ReferralShare labels={labels} />
      </div>
    </div>
  );
}
