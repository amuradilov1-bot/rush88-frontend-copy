import { VariantProps } from 'class-variance-authority';
import { footerVariants } from '../Footer.styles';

export type FooterVariantsProps = VariantProps<typeof footerVariants>;
export type FooterSize = 'lg' | 'md' | 'sm';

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
  icon: React.ReactNode;
  href?: string;
};
