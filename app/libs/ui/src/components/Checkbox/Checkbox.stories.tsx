import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: {
    disabled: false,
    label: 'Checkbox label',
  },
  argTypes: {
    onCheckedChange: { action: 'checked changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 'terms',
    label: 'Accept terms and conditions',
  },
};

export const Checked: Story = {
  args: {
    id: 'checked',
    label: 'Checked checkbox',
    checked: true,
  },
};

export const Indeterminate: Story = {
  args: {
    id: 'indeterminate',
    label: 'Indeterminate checkbox',
    checked: 'indeterminate',
  },
};

export const Disabled: Story = {
  args: {
    id: 'disabled',
    label: 'Disabled checkbox',
    disabled: true,
  },
};

export const Error: Story = {
  name: 'Error state',
  args: {
    id: 'error',
    label: 'Error state',
    'aria-invalid': true,
  },
};
