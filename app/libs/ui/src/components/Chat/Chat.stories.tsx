import type { Meta, StoryObj } from '@storybook/react';
import { Chat } from './Chat';
import { EXAMPLE_MESSAGES } from './helper';

const meta: Meta<typeof Chat> = {
  title: 'Components/Chat',
  component: Chat,
  args: {
    messages: EXAMPLE_MESSAGES,
  },
};

export default meta;
type Story = StoryObj<typeof Chat>;

export const SimpleChat: Story = {
  render: args => (
    <Chat
      totalMessagesAmount={10}
      messages={args.messages}
      maxMessageLength={120}
    />
  ),
};
