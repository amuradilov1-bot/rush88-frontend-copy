import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { AuthFormHeader } from './AuthFormHeader';

const defaultProps = {
  title: 'Sign Up',
  closeAriaLabel: 'Close dialog',
};

describe('AuthFormHeader', () => {
  describe('Title render', () => {
    it('renders title text', () => {
      render(<AuthFormHeader {...defaultProps} />);

      expect(screen.getByText('Sign Up')).toBeInTheDocument();
    });

    it('renders brandLogo when provided', () => {
      render(
        <AuthFormHeader
          {...defaultProps}
          brandLogo={<span data-testid="brand-logo">Logo</span>}
        />,
      );

      expect(screen.getByTestId('brand-logo')).toBeInTheDocument();
    });

    it('does not render brandLogo when undefined', () => {
      render(<AuthFormHeader {...defaultProps} />);

      expect(screen.queryByTestId('brand-logo')).not.toBeInTheDocument();
    });

    it('close button has correct aria-label', () => {
      render(<AuthFormHeader {...defaultProps} />);

      const closeButton = screen.getByRole('button', { name: 'Close dialog' });
      expect(closeButton).toBeInTheDocument();
    });
  });

  describe('Close button click', () => {
    it('calls onClose when close button clicked', async () => {
      const user = userEvent.setup();
      const onClose = jest.fn();

      render(<AuthFormHeader {...defaultProps} onClose={onClose} />);

      const closeButton = screen.getByRole('button', { name: 'Close dialog' });
      await user.click(closeButton);

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not throw when onClose is undefined', async () => {
      const user = userEvent.setup();

      render(<AuthFormHeader {...defaultProps} />);

      const closeButton = screen.getByRole('button', { name: 'Close dialog' });

      await expect(user.click(closeButton)).resolves.not.toThrow();
    });
  });
});
