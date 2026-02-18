import { Rush88Header } from './components/Rush88Header';
import { Footer } from '@rush88/ui';
import type { ReactNode } from 'react';
import { getRush88FooterProps } from './footer.data';
import { headerProps } from './header.data';

export async function Rush88AppShell({
  children,
  locale,
  isAuthenticated,
}: {
  children: ReactNode;
  locale: string;
  isAuthenticated: boolean;
}) {
  const footerProps = await getRush88FooterProps();

  return (
    <div
      className="min-h-screen bg-[linear-gradient(180deg,#114D46_0%,#111830_52.37%)]"
      lang={locale}
    >
      <Rush88Header {...headerProps} isAuthenticated={isAuthenticated} />
      {children}
      <Footer {...footerProps} />
    </div>
  );
}
