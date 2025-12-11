import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Click me',
    variant: 'primary',
    size: 'md',
    fit: false,
    disabled: false,
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'custom'],
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md', 'lg'],
    },
    fit: { control: { type: 'boolean' } },
    asChild: { control: { type: 'boolean' } },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Custom: Story = {
  args: { variant: 'custom' },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex gap-3 items-center flex-wrap">
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};

export const Fit: Story = {
  render: (args) => (
    <div className="w-80 border border-dashed border-gray-300 p-3 grid gap-2">
      <Button {...args} fit={false}>
        Full width parent (fit = false)
      </Button>
      <Button {...args} fit>
        Fit content (fit = true)
      </Button>
    </div>
  ),
};

export const AsChildLink: Story = {
  args: { asChild: true },
  render: (args) => (
    <Button {...args}>
      <a href="#" className="no-underline">
        Link inside Button
      </a>
    </Button>
  ),
};

export const WithIcon: Story = {
  render: (args) => (
    <Button {...args}>
      {/* Simple inline SVG icon for demonstration */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="mr-2"
        aria-hidden
      >
        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm1 15h-2v-2h2zm0-4h-2V7h2z" />
      </svg>
      With icon
    </Button>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};
