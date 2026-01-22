import { Button } from '../Button';

type FooterLink = {
  label: string;
  href: string;
};

type FooterContact = {
  label: string;
  value: string;
  href?: string;
};

type FooterBadge = {
  label: string;
  icon?: React.ReactNode;
};

type FooterProps = {
  logo: React.ReactNode;
  mobileLogo: React.ReactNode;
  links: FooterLink[];
  contacts: FooterContact[];
  badges: FooterBadge[];
  supportButtonText?: string;
  onSupportClick?: () => void;
};

export const Footer = ({
  logo,
  mobileLogo,
  links,
  contacts,
  badges,
  supportButtonText,
  onSupportClick,
  ...props
}: FooterProps) => {
  return (
    <footer className="bg-disabled-300 w-full text-white" {...props}>
      <div className="mx-auto px-8 py-10 sm:px-6 lg:px-16">
        <div className="mb-8 flex justify-center md:justify-start">
          <div className="text-primary-300 text-2xl font-black tracking-wider italic md:hidden">
            {mobileLogo}
          </div>
          <div className="text-primary-300 hidden text-2xl font-black tracking-wider italic md:block">
            {logo}
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 md:hidden">
          <nav className="flex flex-col items-center gap-4">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary-300 text-md text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button
            variant="primary"
            size="md"
            className="bg-gradient-primary-100 w-full max-w-sm rounded-md font-semibold text-white hover:opacity-80"
            onClick={onSupportClick}
          >
            {supportButtonText}
          </Button>

          <div className="flex flex-col items-center gap-6 text-center">
            {contacts.map((contact, index) => (
              <div key={index} className="flex flex-col gap-1">
                <span className="text-primary-300 text-md">
                  {contact.label}
                </span>
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="text-md text-white transition-colors hover:text-white"
                  >
                    {contact.value}
                  </a>
                ) : (
                  <span className="text-md text-white">{contact.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden grid-cols-3 gap-8 md:grid">
          <div className="flex flex-col gap-6">
            <nav className="flex flex-col gap-4">
              {links.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-primary-300 text-md text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            {contacts.map((contact, index) => (
              <div key={index} className="flex flex-col gap-1">
                <span className="text-primary-300 text-md">
                  {contact.label}
                </span>
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="text-md text-white transition-colors hover:text-white"
                  >
                    {contact.value}
                  </a>
                ) : (
                  <span className="text-md text-white">{contact.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-start justify-end">
            <Button
              variant="primary"
              size="md"
              className="bg-gradient-primary-100 rounded-md font-semibold text-white hover:opacity-80"
              onClick={onSupportClick}
            >
              {supportButtonText}
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-6 md:hidden">
          <div className="flex flex-col items-center gap-6">
            {badges[2] && (
              <div className="flex items-center justify-center">
                {badges[2].icon}
              </div>
            )}

            <div className="flex items-center justify-center gap-8">
              {badges[0] && (
                <div className="flex items-center">{badges[0].icon}</div>
              )}
              {badges[1] && (
                <div className="flex items-center">{badges[1].icon}</div>
              )}
            </div>

            {badges[3] && (
              <div className="flex items-center justify-center">
                {badges[3].icon}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 hidden items-center justify-between pt-8 md:flex">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-gray-400"
            >
              {badge.icon}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
