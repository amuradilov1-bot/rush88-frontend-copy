import { Text, cn } from '@casino/ui';

type LegalNoticeProps = {
  prefix: string;
  termsLabel: string;
  termsUrl: string;
  andLabel: string;
  privacyLabel: string;
  privacyUrl: string;
  textClassName: string;
  linkClassName: string;
};

export const LegalNotice = ({
  prefix,
  termsLabel,
  termsUrl,
  andLabel,
  privacyLabel,
  privacyUrl,
  textClassName,
  linkClassName,
}: LegalNoticeProps) => (
  <Text variant="bodyXs" className={cn(textClassName)}>
    {prefix}&nbsp;
    <a
      href={termsUrl}
      className={cn(linkClassName)}
      data-testid="account-legal-terms-link"
    >
      {termsLabel}
    </a>
    &nbsp;
    {andLabel}&nbsp;
    <a
      href={privacyUrl}
      className={cn(linkClassName)}
      data-testid="account-legal-privacy-link"
    >
      {privacyLabel}
    </a>
  </Text>
);
