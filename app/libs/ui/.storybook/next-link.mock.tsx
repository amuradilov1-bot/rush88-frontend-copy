import React from 'react';

type Props = {
  href: any;
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Link({ href, children, ...rest }: Props) {
  const finalHref = typeof href === 'string' ? href : (href?.pathname ?? '#');

  return (
    <a href={finalHref} {...rest}>
      {children}
    </a>
  );
}
