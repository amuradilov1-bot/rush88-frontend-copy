import type { Meta, StoryObj } from '@storybook/react';

import { Combobox } from './Combobox';

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
  { label: 'Option 4', value: '4' },
  { label: 'Option 5', value: '5' },
];

const meta: Meta<typeof Combobox> = {
  title: 'Components/Combobox',
  component: Combobox,
  args: {
    options,
    placeholder: 'Select options',
    disabled: false,
    emptyListLabel: 'No options found',
    selectedItemsLabel: 'Selected items',
  },
  argTypes: {
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => (
    <div className="flex flex-col">
      <Combobox {...args} />
    </div>
  ),
};

export const WithLabel: Story = {
  args: {
    label: 'Choose options',
  },
  render: args => (
    <div className="flex flex-col">
      <Combobox {...args} />
    </div>
  ),
};

export const WithSelectedItems: Story = {
  args: {
    value: ['1', '3'],
  },
  render: args => (
    <div className="flex flex-col">
      <Combobox {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: args => (
    <div className="flex flex-col">
      <Combobox {...args} />
    </div>
  ),
};

export const Error: Story = {
  name: 'Error state',
  args: {
    'aria-invalid': true,
  },
  render: args => (
    <div className="flex flex-col">
      <Combobox {...args} />
    </div>
  ),
};

export const CustomLabels: Story = {
  args: {
    selectedItemsLabel: 'Items picked',
    emptyListLabel: 'Nothing to show here',
    options: [],
  },
  render: args => (
    <div className="flex flex-col">
      <Combobox {...args} />
    </div>
  ),
};
