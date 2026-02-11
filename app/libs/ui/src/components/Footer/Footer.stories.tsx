import type { Meta, StoryObj } from '@storybook/react';
import { Footer } from './Footer';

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

const links = [
  { label: 'About Us', href: '/about' },
  { label: 'Terms and Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Bonus Policy', href: '/bonus-policy' },
  { label: 'Sports Betting Guide', href: '/sports-betting-guide' },
  { label: 'Responsible Gaming', href: '/responsible-gaming' },
];

const contacts = [
  {
    label: 'Technical support',
    value: 'support@gorillacasino.com',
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

const meta: Meta<typeof Footer> = {
  title: 'Components/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    logo: <PlaceholderLogo />,
    mobileLogo: <PlaceholderMobileLogo />,
    links,
    contacts,
    supportButtonText: 'Support chat 24/7',
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Large: Story = {
  args: {
    size: 'lg',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
};
