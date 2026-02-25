'use client';

import { Modal } from '@rush88/ui';
import type { ModalProps } from '@rush88/ui';

import { InfoModalTitle } from './InfoModalTitle';

type InfoModalProps = Omit<ModalProps, 'title'> & {
  title: React.ReactNode;
  icon: React.ReactNode;
  children: React.ReactNode;
};

export const InfoModal = ({
  title,
  icon,
  children,
  ...modalProps
}: InfoModalProps) => (
  <Modal
    windowClassName="flex flex-col gap-4 w-full max-w-139 sm:p-8"
    variant="confirm"
    closeOnOverlayClick={false}
    titleClassName="mb-0 sm:mb-0"
    title={<InfoModalTitle title={title} icon={icon} />}
    {...modalProps}
  >
    {children}
  </Modal>
);
