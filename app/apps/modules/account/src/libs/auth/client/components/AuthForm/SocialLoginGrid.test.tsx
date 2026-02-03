import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { SocialLoginGrid } from './SocialLoginGrid';
import { SocialLogin } from './types';

const mockItems: SocialLogin[] = [
  {
    label: 'Google',
    badge: <span data-testid="badge-google">G</span>,
    ariaLabel: 'Sign in with Google',
  },
  {
    label: 'Facebook',
    badge: <span data-testid="badge-facebook">F</span>,
    ariaLabel: 'Sign in with Facebook',
  },
  {
    label: 'Apple',
    badge: <span data-testid="badge-apple">A</span>,
    ariaLabel: 'Sign in with Apple',
  },
];

const defaultProps = {
  items: mockItems,
  buttonClassName: 'button-class',
};

describe('SocialLoginGrid', () => {
  describe('Renders all items', () => {
    it('renders correct number of buttons', () => {
      render(<SocialLoginGrid {...defaultProps} />);

      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(3);
    });

    it('buttons have correct aria-labels via ariaLabelTemplate', () => {
      render(<SocialLoginGrid {...defaultProps} />);

      expect(
        screen.getByRole('button', { name: 'Sign in with Google' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Sign in with Facebook' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Sign in with Apple' }),
      ).toBeInTheDocument();
    });

    it('renders badges', () => {
      render(<SocialLoginGrid {...defaultProps} />);

      expect(screen.getByTestId('badge-google')).toBeInTheDocument();
      expect(screen.getByTestId('badge-facebook')).toBeInTheDocument();
      expect(screen.getByTestId('badge-apple')).toBeInTheDocument();
    });
  });

  describe('onItemClick fires with correct item', () => {
    it('calls onItemClick when button clicked', async () => {
      const user = userEvent.setup();
      const onItemClick = jest.fn();

      render(<SocialLoginGrid {...defaultProps} onItemClick={onItemClick} />);

      const button = screen.getByRole('button', {
        name: 'Sign in with Google',
      });
      await user.click(button);

      expect(onItemClick).toHaveBeenCalledTimes(1);
    });

    it('passes correct item to onItemClick', async () => {
      const user = userEvent.setup();
      const onItemClick = jest.fn();

      render(<SocialLoginGrid {...defaultProps} onItemClick={onItemClick} />);

      const facebookButton = screen.getByRole('button', {
        name: 'Sign in with Facebook',
      });
      await user.click(facebookButton);

      expect(onItemClick).toHaveBeenCalledWith(mockItems[1]);
    });

    it('does not throw when onItemClick is undefined', async () => {
      const user = userEvent.setup();

      render(<SocialLoginGrid {...defaultProps} />);

      const button = screen.getByRole('button', {
        name: 'Sign in with Google',
      });

      await expect(user.click(button)).resolves.not.toThrow();
    });
  });
});
