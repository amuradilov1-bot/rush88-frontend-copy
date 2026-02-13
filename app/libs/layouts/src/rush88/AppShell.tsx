import type { ReactNode } from 'react';
import { Footer } from '@rush88/ui';
import Image from 'next/image';
import { getRush88FooterData } from './footer.data';

export async function Rush88AppShell({ children }: { children: ReactNode }) {
  const footer = await getRush88FooterData();

  return (
    <div className="bg-dark-500 min-h-screen">
      <div className="container mx-auto p-4">{children}</div>
      <Footer
        size="lg"
        logo={
          <Image
            src="/images/logo.svg"
            alt="Logo"
            width={160}
            height={44}
            priority
          />
        }
        mobileLogo={
          <Image
            src="/images/mobile-logo.svg"
            alt="Logo"
            width={120}
            height={32}
            priority
          />
        }
        links={footer.links}
        contacts={footer.contacts}
        supportButtonText={footer.supportButtonText}
        badges={footer.badges}
      />
    </div>
  );
}
