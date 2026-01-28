import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { LegalNotice } from './LegalNotice';

const defaultProps = {
  prefix: 'By signing up, you agree to our',
  termsLabel: 'Terms of Service',
  termsUrl: '/terms',
  andLabel: 'and',
  privacyLabel: 'Privacy Policy',
  privacyUrl: '/privacy',
  textClassName: 'text-gray-500',
  linkClassName: 'text-blue-500 underline',
};

describe('LegalNotice', () => {
  describe('Content rendering', () => {
    it('renders prefix text', () => {
      render(<LegalNotice {...defaultProps} />);

      expect(
        screen.getByText(/By signing up, you agree to our/),
      ).toBeInTheDocument();
    });

    it('renders terms link with correct href and label', () => {
      render(<LegalNotice {...defaultProps} />);

      const termsLink = screen.getByRole('link', { name: 'Terms of Service' });
      expect(termsLink).toBeInTheDocument();
      expect(termsLink).toHaveAttribute('href', '/terms');
    });

    it('renders privacy link with correct href and label', () => {
      render(<LegalNotice {...defaultProps} />);

      const privacyLink = screen.getByRole('link', { name: 'Privacy Policy' });
      expect(privacyLink).toBeInTheDocument();
      expect(privacyLink).toHaveAttribute('href', '/privacy');
    });

    it('renders "and" label between links', () => {
      render(<LegalNotice {...defaultProps} />);

      expect(screen.getByText(/and/)).toBeInTheDocument();
    });
  });
});
