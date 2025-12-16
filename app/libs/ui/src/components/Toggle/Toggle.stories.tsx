import { ComponentProps, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from './Toggle';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    Story => (
      <div className="p-4">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    options: { control: 'object' },
    value: { control: 'text' },
    variant: {
      control: 'select',
      options: ['primary'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultOptions = [
  { value: 'casino', label: 'Casino' },
  { value: 'sports', label: 'Sports' },
];

const TogglePrimaryRender = (args: ComponentProps<typeof Toggle>) => {
  const [value, setValue] = useState('casino');
  return <Toggle {...args} value={value} onChange={setValue} />;
};

export const Primary: Story = {
  render: args => <TogglePrimaryRender {...args} />,
  args: {
    value: 'casino',
    onChange: () => {
      /* noop for storybook args */
    },
    options: defaultOptions,
    variant: 'primary',
    size: 'md',
  },
};
