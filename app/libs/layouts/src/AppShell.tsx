import type { ReactNode } from 'react';
import { Rush88AppShell } from './rush88/AppShell';
import { Toaster } from '@casino/ui';

export function AppShell({
  children,
  locale,
  isAuthenticated,
}: {
  children: ReactNode;
  locale: string;
  isAuthenticated: boolean;
}) {
  return (
    <Rush88AppShell locale={locale} isAuthenticated={isAuthenticated}>
      {children}
      <Toaster />
    </Rush88AppShell>
  );
}
