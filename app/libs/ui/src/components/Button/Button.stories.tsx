import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';
import { Search } from '../../icons';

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
      options: ['primary', 'secondary', 'disabled'],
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

export const AllButtons: Story = {
  render: args => (
    <div className="flex flex-col gap-3">
      <div className="flex w-80 flex-wrap items-center gap-3 border border-dashed border-gray-300 p-3">
        <Button {...args} variant="primary" size="sm">
          Small
        </Button>
        <Button {...args} variant="secondary" size="md">
          Medium
        </Button>
        <Button {...args} variant="disabled" size="lg">
          Large
        </Button>
      </div>

      <div className="grid w-80 gap-2 border border-dashed border-gray-300 p-3">
        <Button {...args} fit={false}>
          Full width parent (fit = false)
        </Button>
        <Button {...args} fit>
          Fit content (fit = true)
        </Button>
      </div>

      <div className="grid w-80 gap-2 border border-dashed border-gray-300 p-3">
        <Button {...args} asChild={true}>
          <a
            href="about:blank"
            className="no-underline"
            target="_blank"
            rel="noreferrer"
          >
            Link inside Button
          </a>
        </Button>
      </div>

      <div className="flex w-fit flex-wrap items-center gap-3 border border-dashed border-gray-300 p-3">
        <Button {...args} variant="primary" size="sm" icon iconPosition="left">
          <Search /> Search
        </Button>
        <Button
          {...args}
          variant="secondary"
          size="md"
          icon
          iconPosition="left"
        >
          <Search /> Search
        </Button>
        <Button
          {...args}
          variant="tertiary"
          size="lg"
          icon
          iconPosition="right"
        >
          <Search /> Search
        </Button>
        <Button {...args} variant="soft" size="lg" icon iconPosition="right">
          <Search /> Search
        </Button>
        <Button
          {...args}
          variant="disabled"
          size="lg"
          icon
          iconPosition="right"
        >
          <Search /> Search
        </Button>
      </div>

      <div className="flex w-fit flex-wrap items-center gap-3 border border-dashed border-gray-300 p-3">
        <Button {...args} variant="primary" size="sm" icon iconPosition="left">
          <Search />
        </Button>
        <Button
          {...args}
          variant="secondary"
          size="md"
          icon
          iconPosition="left"
        >
          <Search />
        </Button>
        <Button
          {...args}
          variant="tertiary"
          size="lg"
          icon
          iconPosition="right"
        >
          <Search />
        </Button>
        <Button {...args} variant="soft" size="lg" icon iconPosition="right">
          <Search />
        </Button>
        <Button
          {...args}
          variant="disabled"
          size="lg"
          icon
          iconPosition="right"
        >
          <Search />
        </Button>
      </div>

      <div className="flex w-fit flex-wrap items-center gap-3 border border-dashed border-gray-300 p-3">
        <Button {...args} variant="primary" size="md" vector>
          Sign In
        </Button>
        <Button {...args} variant="secondary" size="md" vector>
          Sign Up
        </Button>
      </div>
    </div>
  ),
};
