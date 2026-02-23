import type { Meta, StoryObj } from '@storybook/react';
import { SidebarPromoAlt } from './SidebarPromoAlt';

const meta: Meta<typeof SidebarPromoAlt> = {
  title: 'Components/SidebarPromoAlt',
  component: SidebarPromoAlt,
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
      description: 'Left part of the label',
    },
    labelNumber: {
      control: 'text',
      description: 'Right part of the label',
    },
    showLabel: {
      control: 'boolean',
      description: 'Toggle label rendering (if supported in component)',
    },
    href: {
      control: 'text',
      description: 'If provided, wraps component with Link',
    },
    coinIcon: {
      control: false,
      description: 'Coin icon (ReactNode)',
    },
    className: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof SidebarPromoAlt>;

const DesktopCoinIcon = (
  <img
    src="/images/SidebarPromoAlt.png"
    alt="coins"
    width={124}
    height={72}
    style={{ display: 'block' }}
  />
);

const LaptopCoinIcon = (
  <img
    src="/images/SidebarPromoAlt.png"
    alt="coins"
    width={90}
    height={80}
    style={{ display: 'block' }}
  />
);

const MobileCoinIcon = (
  <img
    src="/images/SidebarPromoAlt.png"
    alt="coins"
    width={44}
    height={34}
    style={{ display: 'block' }}
  />
);

export const Desktop: Story = {
  args: {
    variant: 'desktop',
    balance: '2000',
    label: 'LUCKY',
    labelNumber: 'SPIN!',
    showLabel: true,
    coinIcon: DesktopCoinIcon,
  },
};

export const Laptop: Story = {
  args: {
    variant: 'laptop',
    balance: '2000',
    label: 'LUCKY',
    labelNumber: 'SPIN!',
    showLabel: true,
    coinIcon: LaptopCoinIcon,
  },
};

export const Mobile: Story = {
  args: {
    variant: 'mobile',
    balance: '2000',
    label: 'LUCKY',
    labelNumber: 'SPIN!',
    showLabel: true,
    coinIcon: MobileCoinIcon,
  },
};
