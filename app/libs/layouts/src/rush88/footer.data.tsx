/**
 * TODO: Replace placeholder href values with real routes from backend/router config.
 * TODO: Badge href values are placeholders; wire to correct destinations.
 * NOTE: Text labels are already translated via t().
 */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-ignore - wrong path import that does not exist in this package
// it relies on importing from the app package which has the correct path alias configured
// TODO: Think for better solution to fix this problem
import { getTranslation } from '@/libs/i18n';
import { contactsConfig } from './config';
import {
  BeGambleAwareIcon,
  EighteenPlusIcon,
  GamCareIcon,
  GCBIcon,
} from './icons';
import Image from 'next/image';
import logoSrc from './public/images/logo.svg';
import mobileLogoSrc from './public/images/mobile-logo.svg';

export const getRush88FooterProps = async () => {
  const { t } = await getTranslation(['shell']);

  return {
    size: 'lg' as const,

    logo: <Image src={logoSrc} alt="Logo" width={160} height={44} />,

    mobileLogo: (
      <Image src={mobileLogoSrc} alt="Logo" width={120} height={32} />
    ),

    // TODO: Replace all '/' placeholders with actual route paths.
    links: [
      { label: t('footer.links.about'), href: '/about-us' },
      { label: t('footer.links.terms'), href: '/terms-and-conditions' },
      { label: t('footer.links.privacy'), href: '/privacy-policy' },
      { label: t('footer.links.faq'), href: '/faq' },
      { label: t('footer.links.bonus'), href: '/bonus-policy' },
      { label: t('footer.links.sportsGuide'), href: '/sports-guide' },
      { label: t('footer.links.responsible'), href: '/responsible-gambling' },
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
};
