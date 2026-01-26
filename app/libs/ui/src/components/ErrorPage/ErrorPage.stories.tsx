import type { Meta, StoryObj } from '@storybook/react';
import { ErrorPage } from './ErrorPage';
import { Button } from '../Button';
import Image from 'next/image';

const meta: Meta<typeof ErrorPage> = {
  title: 'Pages/Error',
  component: ErrorPage,
  args: {
    image: '/images/404.png',
    children:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
};

export default meta;
type Story = StoryObj<typeof ErrorPage>;

export const DefaultErrorPage: Story = {
  render: args => (
    <ErrorPage
      onClose={() => console.log('CLOSE')}
      image={
        <Image
          width={300}
          height={500}
          src="/images/error.png"
          alt="Error"
          className="absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2"
        />
      }
    >
      {args.children}
      <Button variant="primary" size="sm" className="mt-3 w-full">
        OK
      </Button>
    </ErrorPage>
  ),
};
