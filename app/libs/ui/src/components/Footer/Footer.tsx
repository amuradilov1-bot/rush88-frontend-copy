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
    <footer className="w-full bg-disabled-300 text-white" {...props}>
      <div className="mx-auto px-8 sm:px-6 lg:px-16 py-10">
        <div className="flex justify-center md:justify-start mb-8">
          <div className="md:hidden text-2xl font-black tracking-wider text-primary-300 italic">
            {mobileLogo}
          </div>
          <div className="hidden md:block text-2xl font-black tracking-wider text-primary-300 italic">
            {logo}
          </div>
        </div>

        <div className="md:hidden flex flex-col items-center gap-8">
          <nav className="flex flex-col gap-4 items-center">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-white hover:text-primary-300 transition-colors text-md"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button
            variant="primary"
            size="md"
            className="bg-gradient-primary-100 hover:opacity-80 text-white font-semibold rounded-md w-full max-w-sm"
            onClick={onSupportClick}
          >
            {supportButtonText}
          </Button>

          <div className="flex flex-col gap-6 items-center text-center">
            {contacts.map((contact, index) => (
              <div key={index} className="flex flex-col gap-1">
                <span className="text-primary-300 text-md">
                  {contact.label}
                </span>
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="text-white hover:text-white transition-colors text-md"
                  >
                    {contact.value}
                  </a>
                ) : (
                  <span className="text-white text-md">{contact.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-3 gap-8">
          <div className="flex flex-col gap-6">
            <nav className="flex flex-col gap-4">
              {links.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white hover:text-primary-300 transition-colors text-md"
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
                    className="text-white hover:text-white transition-colors text-md"
                  >
                    {contact.value}
                  </a>
                ) : (
                  <span className="text-white text-md">{contact.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-start justify-end">
            <Button
              variant="primary"
              size="md"
              className="bg-gradient-primary-100 hover:opacity-80 text-white font-semibold rounded-md"
              onClick={onSupportClick}
            >
              {supportButtonText}
            </Button>
          </div>
        </div>

        <div className="md:hidden mt-8 pt-6">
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

        <div className="hidden md:flex items-center justify-between mt-8 pt-8">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-gray-400 text-sm"
            >
              {badge.icon}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
