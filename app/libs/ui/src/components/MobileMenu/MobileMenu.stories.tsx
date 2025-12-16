import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { MobileMenu } from './MobileMenu';
import { MenuItemConfig } from './MobileMenu';

const meta: Meta<typeof MobileMenu> = {
  title: 'Components/MobileMenu',
  component: MobileMenu,
  argTypes: {
    menuItems: { control: { type: 'object' } },
    position: {
      control: { type: 'select' },
      options: ['fixed', 'sticky', 'static'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof MobileMenu>;

const MENU_ITEMS: MenuItemConfig[] = [
  { icon: <span>M</span>, hoverIcon: <span>HM</span>, label: 'Menu' },
  { icon: <span>C</span>, hoverIcon: <span>HC</span>, label: 'Casino' },
  {
    icon: <span>HP</span>,
    hoverIcon: <span>HP</span>,
    label: '',
    centered: true,
  },
  { icon: <span>S</span>, hoverIcon: <span>HS</span>, label: 'Search' },
  { icon: <span>PR</span>, hoverIcon: <span>HPR</span>, label: 'Promo' },
];

export const AllMenus: Story = {
  render: () => (
    <div className="p-4">
      <MobileMenu menuItems={MENU_ITEMS} />
    </div>
  ),
};
