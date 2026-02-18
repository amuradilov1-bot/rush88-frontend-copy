/**
 * TODO: Replace placeholder href values with real routes from backend/router config.
 * TODO: Badge href values are placeholders; wire to correct destinations.
 * NOTE: Text labels are already translated via t().
 */
import { getTranslation } from '@/libs/i18n/getTranslation';
import { contactsConfig } from './config';
import {
  BeGambleAwareIcon,
  EighteenPlusIcon,
  GamCareIcon,
  GCBIcon,
} from './icons';
import Image from 'next/image';

export async function getRush88FooterProps() {
  const { t } = await getTranslation(['common']);

  return {
    size: 'lg' as const,

    logo: <Image src="/images/logo.svg" alt="Logo" width={160} height={44} />,

    mobileLogo: (
      <Image src="/images/mobile-logo.svg" alt="Logo" width={120} height={32} />
    ),

    // TODO: Replace all '/' placeholders with actual route paths.
    links: [
      { label: t('footer.links.about'), href: '/' },
      { label: t('footer.links.terms'), href: '/' },
      { label: t('footer.links.privacy'), href: '/' },
      { label: t('footer.links.faq'), href: '/' },
      { label: t('footer.links.bonus'), href: '/' },
      { label: t('footer.links.sportsGuide'), href: '/' },
      { label: t('footer.links.responsible'), href: '/' },
    ],

    contacts: Object.entries(contactsConfig).map(([key, contact]) => ({
      key,
      label: t(`footer.contacts.${key}`),
      value: contact.value,
      href: contact.href,
    })),

    supportButtonText: t('footer.supportButton'),

    // TODO: Replace badge href placeholders with real destinations.
    badges: [
      {
        key: 'begambleaware',
        label: 'BeGambleAware',
        href: '/',
        icon: <BeGambleAwareIcon />,
      },
      {
        key: 'gamcare',
        label: 'GamCare',
        href: '/',
        icon: <GamCareIcon />,
      },
      {
        key: '18plus',
        label: '18+',
        href: '/',
        icon: <EighteenPlusIcon />,
      },
      {
        key: 'gcb',
        label: 'GCB',
        href: '/',
        icon: <GCBIcon />,
      },
    ],
  };
}
