import Image from 'next/image';
import { AuthModal, AuthMode } from '../../libs';

import RushLogo from '../../libs/images/rush88.avif';
import RushLogoFallback from '../../libs/images/rush88Fallback.png';

export default function RegisterPage() {
  return (
    <AuthModal
      mode={AuthMode.signUp}
      brandConfig={{
        title: 'Sign Up',
        brandLogo: (
          <picture>
            <source srcSet={RushLogo.src} type="image/avif" />
            <Image
              src={RushLogoFallback}
              alt="Rush88 Logo"
              className="h-10 w-35 object-contain"
            />
          </picture>
        ),
      }}
    />
  );
}
