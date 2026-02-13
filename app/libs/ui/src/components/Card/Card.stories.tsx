import type { Meta, StoryObj } from '@storybook/react';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  args: {
    size: 'default',
    className: 'max-w-md',
    variant: 'primary',
  },
  argTypes: {
    size: {
      control: { type: 'inline-radio' },
      options: ['default', 'sm'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>
          This is a basic card with header and content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">
          Use card content for body text, lists, form fields, or any custom
          layout.
        </p>
      </CardContent>
    </Card>
  ),
};

export const WithActionAndFooter: Story = {
  render: args => (
    <Card {...args}>
      <CardHeader className="border-b">
        <CardTitle>Team plan</CardTitle>
        <CardDescription>
          Manage billing and workspace settings.
        </CardDescription>
        <CardAction>
          <button className="rounded-md border px-2 py-1 text-xs">Edit</button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="space-y-1 text-sm">
          <p>Members: 12</p>
          <p>Storage used: 78 GB</p>
        </div>
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-muted-foreground text-xs">Updated 2h ago</span>
        <button className="rounded-md border px-2 py-1 text-xs">Upgrade</button>
      </CardFooter>
    </Card>
  ),
};
