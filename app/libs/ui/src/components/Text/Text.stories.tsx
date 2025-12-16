import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';

const meta = {
  title: 'Components/Text',
  component: Text,
  args: {
    children:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    variant: 'bodyMd',
    weight: 'normal',
    asChild: false,
  },
  argTypes: {
    as: { control: 'text' },
    asChild: { control: 'boolean' },
    variant: {
      control: 'select',
      options: [
        'bodyXs',
        'bodySm',
        'bodyMd',
        'bodyLg',
        'headingXl',
        'heading2xl',
        'heading3xl',
        'heading4xl',
        'heading5xl',
        'heading6xl',
      ],
    },
    weight: {
      control: 'inline-radio',
      options: ['normal', 'semibold', 'bold'],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const BodyVariants: Story = {
  name: 'Body variants',
  render: args => (
    <div className="space-y-2">
      <Text {...args} variant="bodyXs">
        bodyXs — {args.children}
      </Text>
      <Text {...args} variant="bodySm">
        bodySm — {args.children}
      </Text>
      <Text {...args} variant="bodyMd">
        bodyMd — {args.children}
      </Text>
      <Text {...args} variant="bodyLg">
        bodyLg — {args.children}
      </Text>
    </div>
  ),
};

export const HeadingVariants: Story = {
  name: 'Heading variants',
  render: args => (
    <div className="space-y-2">
      <Text {...args} variant="headingXl">
        headingXl — {args.children}
      </Text>
      <Text {...args} variant="heading2xl">
        heading2xl — {args.children}
      </Text>
      <Text {...args} variant="heading3xl">
        heading3xl — {args.children}
      </Text>
      <Text {...args} variant="heading4xl">
        heading4xl — {args.children}
      </Text>
      <Text {...args} variant="heading5xl">
        heading5xl — {args.children}
      </Text>
      <Text {...args} variant="heading6xl">
        heading6xl — {args.children}
      </Text>
    </div>
  ),
};

export const Weights: Story = {
  render: args => (
    <div className="space-y-2">
      <Text {...args} weight="normal">
        normal — {args.children}
      </Text>
      <Text {...args} weight="semibold">
        semibold — {args.children}
      </Text>
      <Text {...args} weight="bold">
        bold — {args.children}
      </Text>
    </div>
  ),
};

export const AsProp: Story = {
  name: 'As prop (custom element)',
  args: { as: 'span' },
  render: args => <Text {...args} />,
};

export const AsChild: Story = {
  args: { asChild: true },
  render: args => (
    <Text {...args}>
      <a href="about:blank" target="_blank" rel="noreferrer">
        Lorem ipsum dolor sit amet
      </a>
    </Text>
  ),
};
