import type { Meta, StoryObj } from '@storybook/react';

import { MobileSidemenu } from './MobileSidemenu';

import {
  mobileSidemenuBottomContent,
  mobileSidemenuLabels,
  mobileSidemenuMenuItems,
} from './mobileSidemenu.data';

const meta = {
  title: 'Components/MobileSidemenu',
  component: MobileSidemenu,
  parameters: {
    layout: 'fullscreen',
    backgrounds: { default: 'dark' },
  },
  decorators: [
    Story => (
      <div className="flex h-screen bg-gray-900">
        <Story />
        <div className="flex-1 p-8 text-white">
          <h1 className="mb-4 text-2xl font-bold">Main Content Area</h1>
          <p>
            This area shows how the sidebar integrates with the main content.
          </p>
        </div>
      </div>
    ),
  ],
  argTypes: {
    menuItems: {
      description: 'Array of menu items with optional submenus',
    },
    collapsable: {
      description: 'Whether the sidebar can be collapsed',
      control: 'boolean',
    },
    bottomContent: {
      description: 'Content to render at the bottom of the sidebar',
    },
    labels: {
      description: 'Labels for auth/buttons etc.',
    },
    isAuthenticated: {
      description: 'Auth state for top buttons + logout',
      control: 'boolean',
    },
  },
} satisfies Meta<typeof MobileSidemenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const BottomContent = (
  <div className="flex w-auto items-center justify-center gap-3">
    {mobileSidemenuBottomContent}
  </div>
);

const Icon = (
  <span className="inline-flex">{mobileSidemenuMenuItems[0]?.icon}</span>
);

export const Default: Story = {
  args: {
    isAuthenticated: true,
    menuItems: mobileSidemenuMenuItems,
    collapsable: false,
    bottomContent: BottomContent,
    labels: mobileSidemenuLabels,
  },
};

export const WithDeepNesting: Story = {
  args: {
    isAuthenticated: true,
    menuItems: [
      {
        icon: Icon,
        label: 'Gaming Hub',
        href: '/gaming',
        submenu: [
          {
            icon: Icon,
            label: 'Casino Games',
            href: '/gaming/casino',
            submenu: [
              {
                icon: Icon,
                label: 'Card Games',
                href: '/gaming/casino/cards',
                submenu: [
                  {
                    icon: Icon,
                    label: 'Blackjack Variants',
                    href: '/gaming/casino/cards/blackjack',
                    submenu: [
                      {
                        icon: Icon,
                        label: 'Classic Blackjack',
                        href: '/gaming/casino/cards/blackjack/classic',
                      },
                      {
                        icon: Icon,
                        label: 'European Blackjack',
                        href: '/gaming/casino/cards/blackjack/european',
                      },
                    ],
                  },
                  {
                    icon: Icon,
                    label: 'Baccarat',
                    href: '/gaming/casino/cards/baccarat',
                  },
                ],
              },
              {
                icon: Icon,
                label: 'Slots',
                href: '/gaming/casino/slots',
              },
            ],
          },
        ],
      },
    ],
    labels: mobileSidemenuLabels,
    collapsable: false,
    bottomContent: BottomContent,
  },
};
