import type { Meta, StoryObj } from '@storybook/react';

import { InputGroup } from './InputGroup';
import { Checked, Email, Search } from '../../icons';

const meta: Meta<typeof InputGroup.Root> = {
  title: 'Components/InputGroup',
  component: InputGroup.Root,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup.Root>
        <InputGroup.Input placeholder="Search..." />
        <InputGroup.Addon>
          <Search />
        </InputGroup.Addon>
      </InputGroup.Root>
      <InputGroup.Root>
        <InputGroup.Input type="email" placeholder="Enter your email" />
        <InputGroup.Addon>
          <Email />
        </InputGroup.Addon>
      </InputGroup.Root>
      <InputGroup.Root>
        <InputGroup.Input placeholder="Card number" />
        <InputGroup.Addon>
          <Search />
        </InputGroup.Addon>
        <InputGroup.Addon align="inline-end">
          <Checked />
        </InputGroup.Addon>
      </InputGroup.Root>
    </div>
  ),
};

export const WithButton: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup.Root>
        <InputGroup.Input placeholder="Search..." />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Button aria-label="Search" size="icon-xs">
            <Search />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
    </div>
  ),
};
