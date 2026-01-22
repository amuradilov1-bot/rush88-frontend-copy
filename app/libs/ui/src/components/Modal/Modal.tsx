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
} & ModalVariantsProps;

export const Modal = ({
  children,
  title,
  isVisible,
  onClose,
  variant,
  className,
}: ModalProps) => {
  const handleOnClose = () => {
    onClose(false);
  };

  return (
    <div
      data-state={isVisible ? 'open' : 'closed'}
      className={cn(modalContainer({ className }))}
    >
      <div className={modalOverlay()} onClick={handleOnClose}></div>
      <div
        data-state={isVisible ? 'open' : 'closed'}
        className={cn(modalWindow())}
      >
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
      </div>
    </div>
  );
};
