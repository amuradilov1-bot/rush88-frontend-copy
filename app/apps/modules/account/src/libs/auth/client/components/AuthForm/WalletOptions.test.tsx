import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { WalletOptions } from './WalletOptions';
import { WalletOption } from './types';

const mockOptions: WalletOption[] = [
  {
    label: 'MetaMask',
    badge: <span data-testid="badge-metamask">MM</span>,
    ariaLabel: 'Connect with MetaMask',
  },
  {
    label: 'TrustWallet',
    badge: <span data-testid="badge-trust">TW</span>,
    ariaLabel: 'Connect with TrustWallet',
  },
  {
    label: 'Coinbase',
    badge: <span data-testid="badge-coinbase">CB</span>,
    ariaLabel: 'Connect with Coinbase',
  },
];

const defaultProps = {
  options: mockOptions,
  containerClassName: 'container-class',
  buttonClassName: 'button-class',
  badgeContainerClassName: 'badge-container-class',
  labelClassName: 'label-class',
};

describe('WalletOptions', () => {
  describe('Renders all options', () => {
    it('renders correct number of buttons', () => {
      render(<WalletOptions {...defaultProps} />);

      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(3);
    });

    it('buttons have correct aria-labels via ariaLabelTemplate', () => {
      render(<WalletOptions {...defaultProps} />);

      expect(
        screen.getByRole('button', { name: 'Connect with MetaMask' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Connect with TrustWallet' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Connect with Coinbase' }),
      ).toBeInTheDocument();
    });

    it('renders option labels', () => {
      render(<WalletOptions {...defaultProps} />);

      expect(screen.getByText('MetaMask')).toBeInTheDocument();
      expect(screen.getByText('TrustWallet')).toBeInTheDocument();
      expect(screen.getByText('Coinbase')).toBeInTheDocument();
    });

    it('renders badges', () => {
      render(<WalletOptions {...defaultProps} />);

      expect(screen.getByTestId('badge-metamask')).toBeInTheDocument();
      expect(screen.getByTestId('badge-trust')).toBeInTheDocument();
      expect(screen.getByTestId('badge-coinbase')).toBeInTheDocument();
    });
  });

  describe('onItemClick fires with correct option', () => {
    it('calls onItemClick when button clicked', async () => {
      const user = userEvent.setup();
      const onItemClick = jest.fn();

      render(<WalletOptions {...defaultProps} onItemClick={onItemClick} />);

      const button = screen.getByRole('button', {
        name: 'Connect with MetaMask',
      });
      await user.click(button);

      expect(onItemClick).toHaveBeenCalledTimes(1);
    });

    it('passes correct option to onItemClick', async () => {
      const user = userEvent.setup();
      const onItemClick = jest.fn();

      render(<WalletOptions {...defaultProps} onItemClick={onItemClick} />);

      const trustButton = screen.getByRole('button', {
        name: 'Connect with TrustWallet',
      });
      await user.click(trustButton);

      expect(onItemClick).toHaveBeenCalledWith(mockOptions[1]);
    });

    it('does not throw when onItemClick is undefined', async () => {
      const user = userEvent.setup();

      render(<WalletOptions {...defaultProps} />);

      const button = screen.getByRole('button', {
        name: 'Connect with MetaMask',
      });

      await expect(user.click(button)).resolves.not.toThrow();
    });
  });
});
