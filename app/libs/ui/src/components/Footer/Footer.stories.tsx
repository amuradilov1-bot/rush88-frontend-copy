import type { Meta, StoryObj } from '@storybook/react';
import { Footer } from './Footer';

// Placeholder components for Storybook - actual icons are provided by the consuming app
const PlaceholderLogo = () => (
  <div className="text-primary-1000 text-2xl font-black tracking-wider italic">
    RUSH88
  </div>
);

const PlaceholderMobileLogo = () => (
  <div className="text-primary-1000 text-xl font-black tracking-wider italic">
    R88
  </div>
);

const PlaceholderBadge = ({ text }: { text: string }) => (
  <div className="flex h-8 w-16 items-center justify-center rounded bg-gray-700 text-xs text-gray-300">
    {text}
  </div>
);

const defaultLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Terms and Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Bonus Policy', href: '/bonus-policy' },
  { label: 'Sports Betting Guide', href: '/sports-betting-guide' },
  { label: 'Rush88 Responsible Gaming Policy', href: '/responsible-gaming' },
];

const defaultContacts = [
  {
    label: 'Technical support',
    value: '@gorillacasino.com',
    href: 'mailto:support@gorillacasino.com',
  },
  {
    label: 'Commercial offers',
    value: 'press-service@gorillacasino.com',
    href: 'mailto:press-service@gorillacasino.com',
  },
  {
    label: 'Affiliate program',
    value: 'support@gorilla.partners',
    href: 'mailto:support@gorilla.partners',
  },
];

const defaultBadges = [
  { label: 'BeGambleAware', icon: <PlaceholderBadge text="18+" /> },
  { label: 'GamCare', icon: <PlaceholderBadge text="GamCare" /> },
  { label: 'GCB', icon: <PlaceholderBadge text="GCB" /> },
  { label: '18+', icon: <PlaceholderBadge text="18+" /> },
];

const meta: Meta<typeof Footer> = {
  title: 'Components/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    logo: <PlaceholderLogo />,
    mobileLogo: <PlaceholderMobileLogo />,
    links: defaultLinks,
    contacts: defaultContacts,
    badges: defaultBadges,
    supportButtonText: 'Support chat 24/7',
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {};
