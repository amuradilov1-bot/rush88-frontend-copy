'use client';

import { Modal } from '@rush88/ui';
import type { ModalProps } from '@rush88/ui';
import { BindModalTitle } from './BindModalTitle';

type BindModalProps = Omit<ModalProps, 'title'> & {
  title: React.ReactNode;
  icon: React.ReactNode;
  children: React.ReactNode;
};

export const BindModal = ({
  title,
  icon,
  children,
  ...modalProps
}: BindModalProps) => (
  <Modal
    classNameWindow="flex flex-col gap-4 w-full max-w-139 sm:p-8"
    variant="confirm"
    closeOnOverlayClick={false}
    {...modalProps}
  >
    <BindModalTitle title={title} icon={icon} />
    {children}
  </Modal>
);
