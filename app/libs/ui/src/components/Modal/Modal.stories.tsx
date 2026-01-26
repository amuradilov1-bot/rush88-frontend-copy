import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  args: {
    children:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    title: 'Example of title',
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const DefaultModal: Story = {
  render: args => (
    <Modal
      title={args.title}
      isVisible={true}
      onClose={() => {
        return;
      }}
      variant="default"
    >
      {args.children}
    </Modal>
  ),
};

export const NoTitle: Story = {
  render: args => (
    <Modal
      isVisible={true}
      onClose={() => {
        return;
      }}
      variant="default"
    >
      <div className="sm:mr-6">{args.children}</div>
    </Modal>
  ),
};

export const NoInfo: Story = {
  render: args => (
    <Modal
      title={args.title}
      isVisible={true}
      onClose={() => {
        return;
      }}
      variant="default"
    />
  ),
};

export const ConfirmVariant: Story = {
  render: args => (
    <Modal
      variant="confirm"
      isVisible={true}
      onClose={() => {
        return;
      }}
    >
      {args.children}
    </Modal>
  ),
};

export const ShowOnlyChildren: Story = {
  render: args => (
    <Modal
      showOnlyChildren={true}
      isVisible={true}
      onClose={() => {
        return;
      }}
      variant="default"
    >
      {args.children}
    </Modal>
  ),
};

export const CloseOnOverlayClickDisabled: Story = {
  render: args => (
    <Modal
      closeOnOverlayClick={false}
      isVisible={true}
      onClose={() => {
        alert('Modal closed');
        return;
      }}
      variant="default"
    >
      {args.children}
    </Modal>
  ),
};
