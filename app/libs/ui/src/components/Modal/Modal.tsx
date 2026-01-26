'use client';

import { useCallback, useEffect } from 'react';
import { Button } from '../Button';
import { Close } from '../../icons';
import { cn } from '../../utils';
import {
  modalContainer,
  modalOverlay,
  modalWindow,
  modalTitle,
  modalCloseButton,
} from './Modal.styles';

export type ModalVariant = 'confirm' | 'default';

export type ModalVariantsProps = {
  variant: ModalVariant;
};

export type ModalProps = {
  children?: React.ReactNode;
  title?: string | React.ReactNode;
  isVisible?: boolean;
  onClose: (value: boolean) => void;
  className?: string;
  showOnlyChildren?: boolean;
  closeOnOverlayClick?: boolean;
} & ModalVariantsProps;

export const Modal = ({
  children,
  title,
  isVisible,
  onClose,
  variant,
  className,
  showOnlyChildren,
  closeOnOverlayClick = true,
}: ModalProps) => {
  const handleOnClose = useCallback(() => {
    onClose(false);
  }, [onClose]);

  useEffect(
    function registerEscapeKeyListener() {
      if (!isVisible || !closeOnOverlayClick) {
        return;
      }

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          handleOnClose();
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    },
    [closeOnOverlayClick, handleOnClose, isVisible],
  );

  return (
    <div
      data-state={isVisible ? 'open' : 'closed'}
      className={cn(modalContainer({ className }))}
    >
      <div
        className={modalOverlay()}
        onClick={closeOnOverlayClick ? handleOnClose : undefined}
      ></div>
      <div
        data-state={isVisible ? 'open' : 'closed'}
        className={cn(modalWindow())}
        onClick={event => event.stopPropagation()}
      >
        {showOnlyChildren ? (
          children
        ) : (
          <>
            <Button
              onClick={handleOnClose}
              variant="tertiary"
              className={cn(modalCloseButton({ variant }))}
            >
              <Close />
            </Button>
            {title && (
              <div className={cn(modalTitle(), !children && 'mb-0 sm:mb-0')}>
                {title}
              </div>
            )}
            {children && children}
          </>
        )}
      </div>
    </div>
  );
};
