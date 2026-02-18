import type { ReactNode } from 'react';

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterContact = {
  label: string;
  value: string;
  href?: string;
};

export type FooterBadge = {
  key: string;
  label: string;
  icon: ReactNode;
  href?: string;
};
