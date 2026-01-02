import type { Meta, StoryObj } from '@storybook/react';

import { Select } from './Select';

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  args: {
    options,
    placeholder: 'Select an option',
    disabled: false,
  },
  argTypes: {
    onValueChange: { action: 'value changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => (
    <div className="flex flex-col">
      <Select options={options} {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: args => (
    <div className="flex flex-col">
      <Select options={options} {...args} />
    </div>
  ),
};

export const Error: Story = {
  name: 'Error state',
  args: {
    triggerProps: {
      'aria-invalid': true,
    },
  },
  render: args => (
    <div className="flex flex-col">
      <Select options={options} {...args} />
    </div>
  ),
};
