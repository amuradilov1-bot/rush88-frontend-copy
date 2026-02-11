import { getTranslation } from '@/libs/i18n/getTranslation';
import { contactsConfig } from './config';
import {
  BeGambleAwareIcon,
  EighteenPlusIcon,
  GamCareIcon,
  GCBIcon,
} from './icons';

export async function getRush88FooterData() {
  const { t } = await getTranslation(['common']);

  return {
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
