import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils';
import { Button } from '../Button';
import {
  footerVariants,
  footerContainer,
  footerTopGrid,
  footerLink,
  footerContactLabel,
  footerContactValue,
  footerSupportButton,
  footerBadgesWrap,
  footerLogoWrap,
  footerNav,
  footerNavWrap,
  footerMiddleContacts,
  footerButtonWrap,
  footerBadgesWrapMobile,
} from './Footer.styles';
import Link from 'next/link';
import {
  FooterVariantsProps,
  FooterSize,
  FooterLink,
  FooterContact,
  FooterBadge,
} from './types/footerTypes';

export type FooterProps = HTMLAttributes<HTMLElement> &
  FooterVariantsProps & {
    size?: FooterSize;
    logo: ReactNode;
    mobileLogo?: ReactNode;
    links: FooterLink[];
    contacts: FooterContact[];
    supportButtonText?: string;
    badges?: FooterBadge[];
  };

export const Footer = ({
  className,
  variant,
  size = 'lg',
  logo,
  mobileLogo,
  links,
  contacts,
  badges = [],
  supportButtonText = 'Support chat 24/7',
  ...props
}: FooterProps) => {
  return (
    <footer
      className={cn(footerVariants({ variant, size, className }))}
      {...props}
    >
      <div className={cn(footerContainer({ size }))}>
        <Link href="/" className={cn(footerLogoWrap({ size }))}>
          <div className="block">{size === 'sm' ? mobileLogo : logo}</div>
        </Link>
        {/* TOP */}
        <div className={cn(footerTopGrid({ size }))}>
          {/* Left: logo + links */}
          <div className={cn(footerNavWrap({ size }))}>
            <nav aria-label="Footer links" className={cn(footerNav({ size }))}>
              {links?.map(l => (
                <Link
                  key={`${l.href}-${l.label}`}
                  href={l.href}
                  className={cn(footerLink({ size }))}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Middle: contacts */}
          <div className={cn(footerMiddleContacts({ size }))}>
            <div className="flex flex-col gap-4">
              {contacts?.map(c => {
                const key = `${c.label}-${c.value}-${c.href ?? 'nohref'}`;
                return (
                  <div key={key} className="flex flex-col gap-1">
                    <span className={cn(footerContactLabel({ size }))}>
                      {c.label}
                    </span>

                    {c.href ? (
                      <Link
                        href={c.href}
                        className={cn(footerContactValue({ size }))}
                      >
                        {c.value}
                      </Link>
                    ) : (
                      <span className={cn(footerContactValue({ size }))}>
                        {c.value}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: support button */}
          <div className={cn(footerButtonWrap({ size }))}>
            <Button
              variant="primary"
              size="md"
              className={cn(footerSupportButton({ size }))}
            >
              {supportButtonText}
            </Button>
          </div>
        </div>

        {/* BOTTOM: badges */}
        {badges.length ? (
          <div className={cn(footerBadgesWrap({ size }))}>
            {badges.map(b => {
              const content = b.href ? (
                <Link key={b.key} href={b.href} aria-label={b.label}>
                  {b.icon}
                </Link>
              ) : (
                <span key={b.key} aria-label={b.label}>
                  {b.icon}
                </span>
              );

              return content;
            })}
          </div>
        ) : null}

        {/* BOTTOM: badges (mobile) */}
        {badges.length ? (
          <div className={cn(footerBadgesWrapMobile({ size }))}>
            {(() => {
              const byKey = new Map(badges.map(b => [b.key, b]));

              const render = (key: string, wrapClassName?: string) => {
                const b = byKey.get(key);
                if (!b) return null;

                const node = b.href ? (
                  <Link
                    href={b.href}
                    aria-label={b.label}
                    className={wrapClassName}
                  >
                    {b.icon}
                  </Link>
                ) : (
                  <span aria-label={b.label} className={wrapClassName}>
                    {b.icon}
                  </span>
                );

                return node;
              };

              return (
                <>
                  {render('gcb')}
                  <div className="flex items-center justify-center gap-8">
                    {render('begambleaware', 'w-1/2')}
                    {render('gamcare', 'w-1/2')}
                  </div>
                  {render('18plus')}
                </>
              );
            })()}
          </div>
        ) : null}
      </div>
    </footer>
  );
};
