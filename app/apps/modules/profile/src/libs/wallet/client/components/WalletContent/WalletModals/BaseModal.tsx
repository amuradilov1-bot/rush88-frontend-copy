import { cn, Modal, WarningIcon } from '@rush88/ui';
import type { ReactNode } from 'react';
import type { BaseModalProps } from './types';

type Props = BaseModalProps & {
  title: string;
  description?: string;
  children?: ReactNode;
  showIcon?: boolean;
  'data-testid'?: string;
};

export const BaseModal = ({
  isVisible,
  closeModal,
  title,
  description,
  children,
  showIcon = true,
  'data-testid': dataTestId,
}: Props) => (
  <Modal isVisible={isVisible} onClose={closeModal} data-testid={dataTestId}>
    {showIcon && (
      <WarningIcon className="mx-auto mb-5.5 size-[35px] sm:mb-6.5 sm:size-[75px]" />
    )}
    <p
      className={cn(
        'text-center text-base font-bold text-white sm:text-2xl',
        !showIcon && 'pr-8',
      )}
    >
      {title}
    </p>
    {description && (
      <p className="text-secondary mt-2 text-center text-xs font-semibold sm:text-2xl">
        {description}
      </p>
    )}
    {children}
  </Modal>
);
