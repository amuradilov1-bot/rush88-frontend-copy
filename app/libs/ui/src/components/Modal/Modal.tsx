'use client';

import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useIsMounted } from '@casino/hooks';
import { Button } from '../Button';
import { Close } from '../../icons';
import { cn } from '../../utils';
import {
  modalContainer,
  modalCenterWrapper,
  modalOverlay,
  modalWindow,
  modalTitle,
  modalCloseButton,
} from './Modal.styles';

export type ModalVariant = 'confirm' | 'default';

export type ModalVariantsProps = {
  variant?: ModalVariant;
};

export type ModalProps = {
  children?: React.ReactNode;
  title?: string | React.ReactNode;
  isVisible?: boolean;
  onClose: (value: boolean) => void;
  className?: string;
  windowClassName?: string;
  titleClassName?: string;
  showOnlyChildren?: boolean;
  closeOnOverlayClick?: boolean;
  'data-testid'?: string;
} & ModalVariantsProps;

/** @TODO Add re-usable ModalProvider with active modal state management
 * references: CommunicationModalContext in ProfileInfoForm
 */
export const Modal = ({
  children,
  title,
  isVisible,
  onClose,
  className,
  windowClassName,
  titleClassName,
  showOnlyChildren,
  variant = 'default',
  closeOnOverlayClick = true,
  'data-testid': dataTestId,
}: ModalProps) => {
  const mounted = useIsMounted();

  const handleOnClose = useCallback(() => {
    onClose(false);
  }, [onClose]);

  useEffect(() => {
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
  }, [closeOnOverlayClick, handleOnClose, isVisible]);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isVisible && (
        <div
          className={cn(modalContainer({ className }))}
          data-testid={dataTestId}
        >
          <div className={modalCenterWrapper()}>
            <motion.div
              className={modalOverlay()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeOnOverlayClick ? handleOnClose : undefined}
            />
            <motion.div
              className={cn(modalWindow(), windowClassName)}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.2, ease: 'easeIn' }}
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
                    <div
                      className={cn(
                        modalTitle(),
                        titleClassName,
                        !children && 'mb-0 sm:mb-0',
                      )}
                    >
                      {title}
                    </div>
                  )}
                  {children && children}
                </>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
