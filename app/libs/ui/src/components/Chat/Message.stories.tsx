import type { Meta, StoryObj } from '@storybook/react';
import { Message } from './components/Message';

const meta: Meta<typeof Message> = {
  title: 'Components/Chat/Message',
  component: Message,
  args: {
    message: {
      id: 1,
      text: 'Some simple message text',
      author: 'Author',
      date: new Date(),
      variant: 'default',
      moderatorName: 'Sam',
      avatarSrc:
        'https://upload.wikimedia.org/wikipedia/commons/3/3a/Style_-_Wouldn%27t_It_Be_Nice.png',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Message>;

export const DefaultMessage: Story = {
  render: args => <Message message={args.message} variant={'default'} />,
};

export const UserMessage: Story = {
  render: args => <Message message={args.message} variant={'user'} />,
};

export const ModeratorMessage: Story = {
  render: args => <Message message={args.message} variant={'moderator'} />,
};

export const ReplyMessage: Story = {
  render: args => <Message message={args.message} variant={'reply'} />,
};

export const ErrorMessage: Story = {
  render: args => <Message message={args.message} variant={'error'} />,
};
