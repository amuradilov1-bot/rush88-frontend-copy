import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { BaseModal } from './BaseModal';

jest.mock('@rush88/ui', () => ({
  cn: (...classes: (string | undefined)[]) => classes.filter(Boolean).join(' '),
  Modal: ({
    children,
    isVisible,
    onClose,
  }: {
    children?: React.ReactNode;
    isVisible?: boolean;
    onClose: (value: boolean) => void;
  }) =>
    isVisible ? (
      <div role="dialog">
        {children}
        <button onClick={() => onClose(false)}>Close modal</button>
      </div>
    ) : null,
  WarningIcon: ({ className }: { className?: string }) => (
    <div data-testid="warning-icon" className={className} />
  ),
}));

describe('BaseModal', () => {
  const baseProps = {
    isVisible: true,
    closeModal: jest.fn(),
    title: 'Test Title',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders title text', () => {
    render(<BaseModal {...baseProps} />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    render(<BaseModal {...baseProps} description="Test description" />);
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('does not render description when absent', () => {
    render(<BaseModal {...baseProps} />);
    expect(screen.queryByText('Test description')).not.toBeInTheDocument();
  });

  it('renders WarningIcon by default (showIcon=true)', () => {
    render(<BaseModal {...baseProps} />);
    expect(screen.getByTestId('warning-icon')).toBeInTheDocument();
  });

  it('does not render WarningIcon when showIcon=false', () => {
    render(<BaseModal {...baseProps} showIcon={false} />);
    expect(screen.queryByTestId('warning-icon')).not.toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <BaseModal {...baseProps}>
        <span>child content</span>
      </BaseModal>,
    );
    expect(screen.getByText('child content')).toBeInTheDocument();
  });

  it('passes closeModal as onClose to Modal', async () => {
    const closeModal = jest.fn();
    const user = userEvent.setup();
    render(<BaseModal {...baseProps} closeModal={closeModal} />);
    await user.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(closeModal).toHaveBeenCalledWith(false);
  });

  it('renders nothing when modal is not visible', () => {
    render(<BaseModal {...baseProps} isVisible={false} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByText('Test Title')).not.toBeInTheDocument();
  });
});
