// Example usage of component
// TODO: Will add tests for this component in a future pr

import Image from 'next/image';
import { AuthForm, AuthMode } from '../libs';

import RushLogo from '../libs/images/rush88.avif';
import RushLogoFallback from '../libs/images/rush88Fallback.png';

export default function Index() {
  return (
    <div className="flex flex-col gap-10">
      <AuthForm
        mode={AuthMode.signIn}
        brandConfig={{
          title: 'Sign In',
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

      <AuthForm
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
    </div>
  );
}
