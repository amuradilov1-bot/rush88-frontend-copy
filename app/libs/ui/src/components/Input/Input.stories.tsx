import type { Meta, StoryObj } from '@storybook/react';

import { Input } from './Input';
import type { InputProps } from './components';

const meta: Meta<typeof Input.Text> = {
  title: 'Components/Input',
  component: Input.Text,
  args: {
    placeholder: 'Enter text',
    disabled: false,
    'aria-invalid': false,
    acceptOnlyNumber: false,
  } as Partial<InputProps>,
  argTypes: {
    onChange: { action: 'changed' },
    suffixElement: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => (
    <div className="w-80">
      <Input.Text {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: args => (
    <div className="w-80">
      <Input.Text {...args} />
    </div>
  ),
};

export const Error: Story = {
  name: 'Error state',
  args: { 'aria-invalid': true },
  render: args => (
    <div className="w-80">
      <Input.Text {...args} />
    </div>
  ),
};

export const AcceptOnlyNumber: Story = {
  name: 'Accept only number',
  args: { acceptOnlyNumber: true, placeholder: 'Type: +12345' },
  render: args => (
    <div className="w-80">
      <Input.Text {...args} />
    </div>
  ),
};

export const Password: Story = {
  render: args => (
    <div className="w-80">
      <Input.Password
        placeholder={args.placeholder ?? 'Password'}
        disabled={args.disabled}
      />
    </div>
  ),
};
