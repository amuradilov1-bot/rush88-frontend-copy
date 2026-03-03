import type { Meta, StoryObj } from '@storybook/react';
import { toast } from 'sonner';
import { Toaster } from './Toaster';

const meta: Meta<typeof Toaster> = {
  title: 'Components/Toaster',
  component: Toaster,
  parameters: { layout: 'fullscreen' },
  decorators: [
    Story => (
      <div className="flex min-h-48 flex-col items-start gap-2 p-8">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  render: () => (
    <>
      <Toaster />
      <div className="flex flex-wrap gap-2 text-white">
        <button onClick={() => toast.success('EUR set as default')}>
          Success
        </button>
        <button onClick={() => toast.error('Something went wrong')}>
          Error
        </button>
        <button onClick={() => toast.warning('Please verify your input')}>
          Warning
        </button>
        <button onClick={() => toast.info('Session expires in 5 minutes')}>
          Info
        </button>
      </div>
    </>
  ),
};

export const LongContent: Story = {
  render: () => (
    <>
      <Toaster />
      <button
        className="text-white"
        onClick={() =>
          toast.success(
            'Your withdrawal of 10,000 USD has been submitted and is now awaiting confirmation from the payment provider.',
          )
        }
      >
        Show long toast
      </button>
    </>
  ),
};

export const CustomPosition: Story = {
  args: { position: 'bottom-center' },
  render: args => (
    <>
      <Toaster {...args} />
      <button
        className="text-white"
        onClick={() => toast.success('Bottom-center toast')}
      >
        Show toast
      </button>
    </>
  ),
  argTypes: {
    position: {
      control: { type: 'select' },
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
    },
  },
};
