import type { ReactNode } from 'react';
import { Rush88AppShell } from './rush88/AppShell';

export function AppShell({ children }: { children: ReactNode }) {
  return <Rush88AppShell>{children}</Rush88AppShell>;
}
