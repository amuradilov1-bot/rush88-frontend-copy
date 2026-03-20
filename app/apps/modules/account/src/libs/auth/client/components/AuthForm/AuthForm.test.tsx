import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { AuthForm, AuthFormProps } from './AuthForm';
import { AuthMode } from '@/libs/auth/shared/types';

jest.mock('next-auth/react', () => ({
  signIn: jest.fn(() => Promise.resolve({ error: null })),
}));

jest.mock('@casino/api', () => ({
  ApiError: class ApiError extends Error {
    code: string;
    constructor(code: string, message: string) {
      super(message);
      this.code = code;
    }
  },
  AuthLoginMethod: {
    email: 'email',
    phone: 'phone',
  },
  register: jest.fn(() => Promise.resolve({ accessToken: 'test-token' })),
  sendOtp: jest.fn(() => Promise.resolve()),
  sendCode: jest.fn(() => Promise.resolve()),
  verifyCode: jest.fn(() => Promise.resolve()),
}));

// Mock DOM APIs for input-otp
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

Object.defineProperty(document, 'elementFromPoint', {
  value: jest.fn(() => null),
  writable: true,
});

jest.mock('@casino/utils', () => {
  const actual = jest.requireActual('@casino/utils');
  return {
    ...actual,
    getDefaultCountryCode: jest.fn(() => 'US'),
    isValidPhoneNumber: jest.fn(() => false),
    parsePhoneNumber: jest.fn(() => null),
    AUTH_ROUTES: {
      LOGIN: '/account/login',
      REGISTER: '/account/register',
      LOGOUT: '/account/logout',
    },
  };
});

jest.mock('@casino/hooks', () => ({
  useCountdown: jest.fn(() => ({
    seconds: 59,
    isFinished: false,
    restart: jest.fn(),
  })),
  useStateWithSessionStorage: jest.fn((_key: string, initial: unknown) => {
    let value = initial;
    return [
      value,
      jest.fn((v: unknown) => {
        value = v;
      }),
      jest.fn(),
    ];
  }),
}));

jest.mock('libphonenumber-js', () => ({
  isValidPhoneNumber: jest.fn((value: string) => value === '+1234567890'),
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' },
  }),
}));

const mockPush = jest.fn();
let mockSearchParamsValue = '';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
  }),
  useSearchParams: () => new URLSearchParams(mockSearchParamsValue),
}));

const defaultProps: AuthFormProps = {
  onSubmit: jest.fn(),
  onClose: jest.fn(),
};

describe('AuthForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSearchParamsValue = '';
  });

  describe('Render with default props', () => {
    it('uses default mode (signUp)', () => {
      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{
            texts: {
              signinPasswordLabel: 'Password',
              signinOtpLabel: 'OTP',
              toggleEmailLabel: 'Email',
              togglePhoneLabel: 'Phone',
            },
          }}
        />,
      );

      // In signUp mode, password/OTP toggle should NOT be present
      expect(screen.queryByText('Password')).not.toBeInTheDocument();
      expect(screen.queryByText('OTP')).not.toBeInTheDocument();

      // But email/phone toggle should be present
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Phone')).toBeInTheDocument();
    });

    it('renders header with close button', () => {
      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{ texts: { closeButtonAriaLabel: 'Close dialog' } }}
        />,
      );

      const closeButton = screen.getByRole('button', { name: 'Close dialog' });
      expect(closeButton).toBeInTheDocument();
    });

    it('renders social login grid section', () => {
      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{
            socialLogins: [
              {
                label: 'Google',
                badge: <span data-testid="google-badge">G</span>,
                ariaLabel: 'Sign in with Google',
              },
            ],
          }}
        />,
      );

      expect(screen.getByTestId('google-badge')).toBeInTheDocument();
    });

    it('renders wallet options section', () => {
      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{
            walletOptions: [
              {
                label: 'MetaMask',
                badge: <span data-testid="metamask-badge">M</span>,
                ariaLabel: 'Connect MetaMask wallet',
              },
            ],
          }}
        />,
      );

      expect(screen.getByTestId('metamask-badge')).toBeInTheDocument();
    });

    it('renders legal notice section', () => {
      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{
            texts: {
              termsLabel: 'Terms',
              privacyLabel: 'Privacy',
            },
            links: {
              termsUrl: '/terms',
              privacyUrl: '/privacy',
            },
          }}
        />,
      );

      expect(screen.getByRole('link', { name: 'Terms' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Privacy' })).toBeInTheDocument();
    });
  });

  describe('SignUp/SignIn modes', () => {
    it('signIn mode shows password/OTP toggle', () => {
      render(
        <AuthForm
          {...defaultProps}
          mode={AuthMode.signIn}
          brandConfig={{
            texts: {
              signinPasswordLabel: 'Password',
              signinOtpLabel: 'OTP',
              toggleEmailLabel: 'Email',
              togglePhoneLabel: 'Phone',
            },
          }}
        />,
      );

      // Password/OTP toggle should be present
      expect(screen.getByText('Password')).toBeInTheDocument();
      expect(screen.getByText('OTP')).toBeInTheDocument();

      // Email/Phone toggle should also be present
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Phone')).toBeInTheDocument();
    });

    describe('Toggle interactions', () => {
      it('renders email/phone toggle that can be interacted with', async () => {
        const user = userEvent.setup();

        render(
          <AuthForm
            {...defaultProps}
            brandConfig={{
              texts: {
                toggleEmailLabel: 'Email',
                togglePhoneLabel: 'Phone',
              },
            }}
          />,
        );

        const phoneToggle = screen.getByText('Phone');
        expect(phoneToggle).toBeInTheDocument();

        // Click phone toggle
        await user.click(phoneToggle);

        // Phone toggle is still visible after click
        expect(screen.getByText('Phone')).toBeInTheDocument();
      });

      it('renders password/OTP toggle in signIn mode that can be interacted with', async () => {
        const user = userEvent.setup();

        render(
          <AuthForm
            {...defaultProps}
            mode={AuthMode.signIn}
            brandConfig={{
              texts: {
                signinPasswordLabel: 'Password',
                signinOtpLabel: 'OTP',
                toggleEmailLabel: 'Email',
                togglePhoneLabel: 'Phone',
              },
            }}
          />,
        );

        const otpToggle = screen.getByText('OTP');
        expect(otpToggle).toBeInTheDocument();

        // Click OTP toggle
        await user.click(otpToggle);

        // OTP toggle is still visible after click
        expect(screen.getByText('OTP')).toBeInTheDocument();
      });
    });

    describe('onSubmit/onClose callbacks', () => {
      it('calls onClose when header close button clicked', async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();

        render(
          <AuthForm
            {...defaultProps}
            onClose={onClose}
            brandConfig={{ texts: { closeButtonAriaLabel: 'Close dialog' } }}
          />,
        );

        const closeButton = screen.getByRole('button', {
          name: 'Close dialog',
        });
        await user.click(closeButton);

        expect(onClose).toHaveBeenCalledTimes(1);
      });

      it('does not throw when onClose is undefined', async () => {
        const user = userEvent.setup();

        render(
          <AuthForm
            mode={AuthMode.signUp}
            brandConfig={{ texts: { closeButtonAriaLabel: 'Close dialog' } }}
          />,
        );

        const closeButton = screen.getByRole('button', {
          name: 'Close dialog',
        });

        await expect(user.click(closeButton)).resolves.not.toThrow();
      });
    });

    describe('Config merge', () => {
      it('uses custom title when brandConfig.title provided', () => {
        render(
          <AuthForm
            {...defaultProps}
            brandConfig={{
              title: 'Custom Sign Up',
            }}
          />,
        );

        expect(screen.getByText('Custom Sign Up')).toBeInTheDocument();
      });

      it('uses custom texts when brandConfig.texts provided', () => {
        render(
          <AuthForm
            {...defaultProps}
            brandConfig={{
              texts: {
                termsLabel: 'Custom Terms',
                privacyLabel: 'Custom Privacy',
                toggleEmailLabel: 'Custom Email',
                togglePhoneLabel: 'Custom Phone',
              },
              links: {
                termsUrl: '/custom-terms',
                privacyUrl: '/custom-privacy',
              },
            }}
          />,
        );

        expect(
          screen.getByRole('link', { name: 'Custom Terms' }),
        ).toBeInTheDocument();
        expect(
          screen.getByRole('link', { name: 'Custom Privacy' }),
        ).toBeInTheDocument();
        expect(screen.getByText('Custom Email')).toBeInTheDocument();
        expect(screen.getByText('Custom Phone')).toBeInTheDocument();
      });

      it('uses custom socialLogins array when provided', () => {
        render(
          <AuthForm
            {...defaultProps}
            brandConfig={{
              socialLogins: [
                {
                  label: 'Facebook',
                  badge: <span data-testid="facebook-badge">F</span>,
                  ariaLabel: 'Sign in with Facebook',
                },
                {
                  label: 'Twitter',
                  badge: <span data-testid="twitter-badge">T</span>,
                  ariaLabel: 'Sign in with Twitter',
                },
              ],
            }}
          />,
        );

        expect(screen.getByTestId('facebook-badge')).toBeInTheDocument();
        expect(screen.getByTestId('twitter-badge')).toBeInTheDocument();
      });

      it('uses custom walletOptions array when provided', () => {
        render(
          <AuthForm
            {...defaultProps}
            brandConfig={{
              walletOptions: [
                {
                  label: 'Coinbase',
                  badge: <span data-testid="coinbase-badge">C</span>,
                  ariaLabel: 'Connect Coinbase wallet',
                },
                {
                  label: 'WalletConnect',
                  badge: <span data-testid="walletconnect-badge">W</span>,
                  ariaLabel: 'Connect WalletConnect wallet',
                },
              ],
            }}
          />,
        );

        expect(screen.getByTestId('coinbase-badge')).toBeInTheDocument();
        expect(screen.getByTestId('walletconnect-badge')).toBeInTheDocument();
      });

      it('uses custom brandLogo when provided', () => {
        render(
          <AuthForm
            {...defaultProps}
            brandConfig={{
              brandLogo: <img data-testid="custom-logo" alt="Logo" />,
            }}
          />,
        );

        expect(screen.getByTestId('custom-logo')).toBeInTheDocument();
      });
    });
  });

  describe('Flow states', () => {
    it('shows VerificationCodeScreen when confirmationCodeSentTo param is set', () => {
      mockSearchParamsValue = 'confirmationCodeSentTo=test%40example.com';

      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{
            texts: {
              verificationInstruction: 'Enter verification code',
              verifyButton: 'Verify',
              resendCountdown: (seconds: number) => `Resend in ${seconds}s`,
            },
          }}
        />,
      );

      expect(screen.getByText('test@example.com')).toBeInTheDocument();
      expect(screen.getByText('Enter verification code')).toBeInTheDocument();
    });

    it('shows VerificationCodeScreen with phone number when confirmationCodeSentTo is phone', () => {
      mockSearchParamsValue = 'confirmationCodeSentTo=%2B12345678900';

      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{
            texts: {
              verificationInstruction: 'Enter verification code',
              verifyButton: 'Verify',
              resendCountdown: (seconds: number) => `Resend in ${seconds}s`,
            },
          }}
        />,
      );

      expect(screen.getByText('Enter verification code')).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Verify' }),
      ).toBeInTheDocument();
    });

    it('VerificationCodeScreen back button clears param and returns to form', async () => {
      const user = userEvent.setup();
      mockSearchParamsValue = 'confirmationCodeSentTo=test%40example.com';

      render(
        <AuthForm
          {...defaultProps}
          brandConfig={{
            texts: {
              verificationInstruction: 'Enter verification code',
              verifyButton: 'Verify',
              backAriaLabel: 'Go back',
              toggleEmailLabel: 'Email',
              togglePhoneLabel: 'Phone',
              resendCountdown: (seconds: number) => `Resend in ${seconds}s`,
            },
          }}
        />,
      );

      expect(screen.getByText('Enter verification code')).toBeInTheDocument();

      const backButton = screen.getByRole('button', { name: 'Go back' });
      await user.click(backButton);

      expect(mockPush).toHaveBeenCalled();
    });
  });
});
