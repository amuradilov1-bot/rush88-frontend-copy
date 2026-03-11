import { Rush88Header } from './components/Rush88Header';
import { Footer, Sidebar } from '@rush88/ui';
import type { ReactNode } from 'react';
import { getRush88FooterProps } from './footer.data';
import { headerProps } from './header.data';
import { getRush88SidebarProps } from './sidebar.data';
import LanguageSwitcherClient from './LanguageSwitcherClient';

export const Rush88AppShell = async ({
  children,
  locale,
  isAuthenticated,
}: {
  children: ReactNode;
  locale: string;
  isAuthenticated: boolean;
}) => {
  const footerProps = await getRush88FooterProps();
  const sidebarProps = await getRush88SidebarProps();

  return (
    <div className="min-h-screen bg-[var(--color-dark-500)]" lang={locale}>
      <Rush88Header {...headerProps} isAuthenticated={isAuthenticated} />

      <div className="flex min-h-[calc(100vh-90px)] max-w-screen gap-4">
        <Sidebar
          {...sidebarProps}
          topContent={<LanguageSwitcherClient locale={locale} />}
        />
        <div className="min-w-0 flex-1 pr-4">
          {children}
          <Footer {...footerProps} />
        </div>
      </div>
    </div>
  );
};
