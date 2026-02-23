import type { Meta, StoryObj } from '@storybook/react';

import { Sidebar } from './Sidebar';
import type { MenuItem } from '../../index';

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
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
            Resize the viewport (Storybook toolbar) to see Sidebar switch
            between sm/md/lg purely via breakpoints.
          </p>
        </div>
      </div>
    ),
  ],
  argTypes: {
    menuItems: { description: 'Array of menu items with optional submenus' },
    bottomContent: {
      description: 'Content to render at the bottom of the sidebar',
    },
    topContent: { description: 'Optional content above the menu' },
  },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

const PlaceholderIcon = (
  <span
    aria-hidden="true"
    className="inline-flex h-4 w-4 items-center justify-center rounded bg-white/10 text-[10px] text-white/60"
  >
    •
  </span>
);

const menuItems: MenuItem[] = [
  {
    icon: PlaceholderIcon,
    label: 'Casino',
    submenu: [
      { icon: PlaceholderIcon, label: 'Favorite', href: '/' },
      { icon: PlaceholderIcon, label: 'Popular', href: '/' },
      { icon: PlaceholderIcon, label: 'New Releases', href: '/' },
      { icon: PlaceholderIcon, label: 'Live Casino', href: '/' },
      { icon: PlaceholderIcon, label: 'Original games', href: '/' },
      { icon: PlaceholderIcon, label: 'Crash games', href: '/' },
      { icon: PlaceholderIcon, label: 'Funky games', href: '/' },
      { icon: PlaceholderIcon, label: 'Asia games', href: '/' },
      { icon: PlaceholderIcon, label: 'Game shows', href: '/' },
    ],
  },
  {
    icon: PlaceholderIcon,
    label: 'Sports',
    submenuGroups: [
      {
        items: [
          { icon: PlaceholderIcon, label: 'Live', href: '/' },
          { icon: PlaceholderIcon, label: 'Football', href: '/' },
          { icon: PlaceholderIcon, label: 'Basketball', href: '/' },
          { icon: PlaceholderIcon, label: 'Tennis', href: '/' },
          { icon: PlaceholderIcon, label: 'Cricket', href: '/' },
          { icon: PlaceholderIcon, label: 'Esports', href: '/' },
        ],
      },
      {
        items: [
          { icon: PlaceholderIcon, label: 'Marbles', href: '/' },
          { icon: PlaceholderIcon, label: 'Lottery', href: '/' },
          { icon: PlaceholderIcon, label: 'VIP Levels', href: '/' },
          { icon: PlaceholderIcon, label: 'Live Wire', href: '/' },
          {
            icon: PlaceholderIcon,
            label: 'Promotions',
            href: '/',
            submenu: [
              { icon: PlaceholderIcon, label: 'Card Games', href: '/' },
              { icon: PlaceholderIcon, label: 'Table Games', href: '/' },
            ],
          },
          { icon: PlaceholderIcon, label: 'Tournaments', href: '/' },
          { icon: PlaceholderIcon, label: 'Jackpot', href: '/' },
          { icon: PlaceholderIcon, label: 'Promo Cage', href: '/' },
          { icon: PlaceholderIcon, label: 'Rush Rewards', href: '/' },
          { icon: PlaceholderIcon, label: 'Bonus Store', href: '/' },
        ],
      },
      {
        items: [
          { icon: PlaceholderIcon, label: 'Players Chat', href: '/' },
          { icon: PlaceholderIcon, label: 'Refer-a-friend', href: '/' },
          { icon: PlaceholderIcon, label: 'Affilate program', href: '/' },
          { icon: PlaceholderIcon, label: 'Support chat 24/7', href: '/' },
          { icon: PlaceholderIcon, label: 'Telegram Support Chat', href: '/' },
        ],
      },
    ],
  },
];

const BottomContent = (
  <div className="flex w-auto items-center justify-center gap-3">
    <a
      href="https://t.me/"
      className="bg-siderbar-dark flex h-9 w-9 items-center justify-center text-xs text-white/80"
      target="_blank"
      rel="noreferrer"
      aria-label="Telegram"
      title="Telegram"
    >
      TG
    </a>
    <a
      href="https://x.com/"
      className="bg-siderbar-dark flex h-9 w-9 items-center justify-center text-xs text-white/80"
      target="_blank"
      rel="noreferrer"
      aria-label="X"
      title="X"
    >
      X
    </a>
    <a
      href="https://instagram.com/"
      className="bg-siderbar-dark flex h-9 w-9 items-center justify-center text-xs text-white/80"
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram"
      title="Instagram"
    >
      IG
    </a>
    <a
      href="https://tiktok.com/"
      className="bg-siderbar-dark flex h-9 w-9 items-center justify-center text-xs text-white/80"
      target="_blank"
      rel="noreferrer"
      aria-label="TikTok"
      title="TikTok"
    >
      TT
    </a>
  </div>
);

export const Default: Story = {
  args: {
    menuItems,
    bottomContent: BottomContent,
  },
};
