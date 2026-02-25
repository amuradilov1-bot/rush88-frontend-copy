'use client';

import { Button, cn, UnverifiedIcon, VerifiedIcon } from '@rush88/ui';
import type { ButtonProps } from '@rush88/ui';

type VerificationButtonProps = {
  isVerified: boolean;
  label: string;
  verifiedLabel: string;
  className?: string;
} & ButtonProps;

export const VerificationButton = ({
  isVerified,
  onClick,
  label,
  verifiedLabel,
  className,
  ...props
}: VerificationButtonProps) => {
  return (
    <Button
      type="button"
      onClick={onClick}
      variant="soft"
      disabled={isVerified}
      icon
      iconPosition="left"
      className={cn(
        'h-10.5 w-full max-md:mt-6 md:mb-4 md:w-31',
        isVerified && 'bg-gradient-primary-110 text-white',
        className,
      )}
      {...props}
    >
      {isVerified ? <VerifiedIcon /> : <UnverifiedIcon />}
      {isVerified ? verifiedLabel : label}
    </Button>
  );
};
