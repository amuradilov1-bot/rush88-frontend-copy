import { Button } from '@casino/ui';

type ConfirmModalActionsProps = {
  onConfirm: () => void;
  onCancel?: () => void;
  confirmLabel: string;
  cancelLabel?: string;
  confirmDisabled?: boolean;
  confirmTestId?: string;
  cancelTestId?: string;
};

export const ConfirmModalActions = ({
  onConfirm,
  onCancel,
  confirmLabel,
  cancelLabel,
  confirmDisabled,
  confirmTestId,
  cancelTestId,
}: ConfirmModalActionsProps) => (
  <div className="mt-7.5 flex justify-center gap-3.5 sm:gap-6">
    <Button
      onClick={onConfirm}
      disabled={confirmDisabled}
      data-testid={confirmTestId}
    >
      {confirmLabel}
    </Button>
    {onCancel && cancelLabel && (
      <Button onClick={onCancel} variant="secondary" data-testid={cancelTestId}>
        {cancelLabel}
      </Button>
    )}
  </div>
);
