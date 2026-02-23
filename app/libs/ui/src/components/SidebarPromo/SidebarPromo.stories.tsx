import type { Meta, StoryObj } from '@storybook/react';
import { SidebarPromo } from './SidebarPromo';

const meta: Meta<typeof SidebarPromo> = {
  title: 'Components/SidebarPromo',
  component: SidebarPromo,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    Story => (
      <div style={{ width: 320, padding: 16 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: 'select',
      options: ['desktop', 'laptop', 'mobile'],
      description: 'Visual variant',
    },
    balance: {
      control: 'text',
      description:
        'Coin balance (string/number). If empty, mobile can show small icon.',
    },
    label: {
      control: 'text',
      description: 'Left part of the brand label',
    },
    labelNumber: {
      control: 'text',
      description: 'Right part of the brand label',
    },
    showLabel: {
      control: 'boolean',
      description: 'Toggle label rendering (if supported in component)',
    },
    href: {
      control: 'text',
      description: 'If provided, wraps component with Next Link',
    },
    coinIcon: {
      control: false,
      description: 'Coin icon (ReactNode)',
    },
    coinIconsmall: {
      control: false,
      description: 'Small coin icon for mobile when balance is not provided',
    },
    className: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof SidebarPromo>;

const DesktopCoinIcon = (
  <img
    src="/images/SidebarPromoIcon.png"
    alt="coins"
    width={124}
    height={72}
    style={{ display: 'block' }}
  />
);

const LaptopCoinIcon = (
  <img
    src="/images/SidebarPromoIcon-laptop.png"
    alt="coins"
    width={70}
    height={70}
    style={{ display: 'block' }}
  />
);

const MobileCoinIcon = (
  <img
    src="/images/SidebarPromoIcon-laptop.png"
    alt="coins"
    width={42}
    height={42}
    style={{ display: 'block' }}
  />
);

const MobileCoinIconSmall = (
  <img
    src="/images/SidebarPromoIcon-laptop.png"
    alt="coins"
    width={28}
    height={28}
    style={{ display: 'block' }}
  />
);

export const Desktop: Story = {
  args: {
    variant: 'desktop',
    balance: '2000',
    label: 'RUSH',
    labelNumber: '88',
    showLabel: true,
    coinIcon: DesktopCoinIcon,
  },
};

export const Laptop: Story = {
  args: {
    variant: 'laptop',
    balance: '2000',
    label: 'RUSH',
    labelNumber: '88',
    showLabel: true,
    coinIcon: LaptopCoinIcon,
  },
};

export const Mobile: Story = {
  args: {
    variant: 'mobile',
    balance: '2000',
    label: 'RUSH',
    labelNumber: '88',
    showLabel: true,
    coinIcon: MobileCoinIcon,
    coinIconsmall: MobileCoinIconSmall,
  },
};
