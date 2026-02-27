import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from './Separator';

const meta: Meta<typeof Separator> = {
  title: 'Components/Separator',
  component: Separator,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    orientation: 'horizontal',
    className: 'bg-gradient-to-r from-violet-500 to-fuchsia-500',
  },
  decorators: [
    Story => (
      <div className="w-64 rounded-lg bg-zinc-900 p-4 text-white">
        <p className="text-sm">Above</p>
        <Story />
        <p className="text-sm">Below</p>
      </div>
    ),
  ],
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    className: 'bg-gradient-to-b from-violet-500 to-fuchsia-500',
  },
  decorators: [
    Story => (
      <div className="flex h-12 items-center gap-4 rounded-lg bg-zinc-900 p-4 text-white">
        <p className="text-sm">Left</p>
        <Story />
        <p className="text-sm">Right</p>
      </div>
    ),
  ],
};

export const Decorative: Story = {
  args: {
    orientation: 'horizontal',
    decorative: true,
    className: 'bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500',
  },
  decorators: [
    Story => (
      <div className="w-64 rounded-lg bg-zinc-900 p-4 text-white">
        <p className="text-sm">Decorative (aria-hidden)</p>
        <Story />
        <p className="text-sm">No semantic role</p>
      </div>
    ),
  ],
};
