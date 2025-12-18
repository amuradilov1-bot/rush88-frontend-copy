import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './Header';

const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'dark',
    },
  },
  decorators: [
    Story => (
      <div className="p-4">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    logo: {
      description: 'Logo element to display in the header',
    },
    leftContent: {
      description: 'Content to render on the left side (after logo)',
    },
    rightContent: {
      description: 'Content to render on the right side (before menu)',
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FullFeatured: Story = {
  args: {
    logo: <span className="text-xl font-bold text-white">Rush88</span>,
    leftContent: (
      <span className="hidden md:flex items-center gap-4">Left Content</span>
    ),
    rightContent: <div className="flex items-center gap-3">Right Content</div>,
  },
};
