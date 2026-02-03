import Image from 'next/image';
import { AuthModal, AuthMode } from '../../../../libs';
import { getTranslation } from '../../../../libs/i18n/getTranslation';

import RushLogo from '../../../../libs/images/rush88.avif';
import RushLogoFallback from '../../../../libs/images/rush88Fallback.png';

export default async function RegisterPage() {
  const { t } = await getTranslation(['common']);

  return (
    <AuthModal
      mode={AuthMode.signUp}
      brandConfig={{
        title: t('account.register'),
        brandLogo: (
          <picture>
            <source srcSet={RushLogo.src} type="image/avif" />
            <Image
              src={RushLogoFallback}
              alt={t('account.brand.logoAlt')}
              className="h-10 w-35 object-contain"
            />
          </picture>
        ),
      }}
    />
  );
}
