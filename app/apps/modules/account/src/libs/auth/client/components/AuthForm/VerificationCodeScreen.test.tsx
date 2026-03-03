import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { VerificationCodeScreen } from './VerificationCodeScreen';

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

const mockRestart = jest.fn();

jest.mock('@rush88/hooks', () => ({
  useCountdown: jest.fn(() => ({
    seconds: 59,
    isFinished: false,
    restart: mockRestart,
  })),
}));

const mockIsValidPhoneNumber = jest.fn();
const mockParsePhoneNumber = jest.fn();

jest.mock('@rush88/utils', () => {
  const actual = jest.requireActual('@rush88/utils');
  return {
    ...actual,
    isValidPhoneNumber: (...args: unknown[]) => mockIsValidPhoneNumber(...args),
    parsePhoneNumber: (...args: unknown[]) => mockParsePhoneNumber(...args),
  };
});

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const defaultProps = {
  contactValue: 'test@example.com',
  onBack: jest.fn(),
  onClose: jest.fn(),
  onVerify: jest.fn(),
  onResend: jest.fn(),
  texts: {
    verificationInstruction: 'Enter the code sent to',
    verifyButton: 'Verify',
    resendLink: 'Resend code',
    resendCountdown: (seconds: number) => `Resend in ${seconds}s`,
    backAriaLabel: 'Go back',
    closeButtonAriaLabel: 'Close',
  },
  theme: {},
  title: 'Verification',
};

describe('VerificationCodeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsValidPhoneNumber.mockReturnValue(false);
    mockParsePhoneNumber.mockReturnValue(null);
  });

  describe('Initial render', () => {
    it('renders title, instruction text, and contact value', () => {
      render(<VerificationCodeScreen {...defaultProps} />);

      expect(screen.getByText('Verification')).toBeInTheDocument();
      expect(screen.getByText('Enter the code sent to')).toBeInTheDocument();
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
    });

    it('renders verify button', () => {
      render(<VerificationCodeScreen {...defaultProps} />);

      expect(
        screen.getByRole('button', { name: 'Verify' }),
      ).toBeInTheDocument();
    });
  });

  describe('Back/Close buttons', () => {
    it('calls onBack when back button clicked', async () => {
      const user = userEvent.setup();
      const onBack = jest.fn();

      render(<VerificationCodeScreen {...defaultProps} onBack={onBack} />);

      const backButton = screen.getByRole('button', { name: 'Go back' });
      await user.click(backButton);

      expect(onBack).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when close button clicked', async () => {
      const user = userEvent.setup();
      const onClose = jest.fn();

      render(<VerificationCodeScreen {...defaultProps} onClose={onClose} />);

      const closeButton = screen.getByRole('button', { name: 'Close' });
      await user.click(closeButton);

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Countdown display', () => {
    it('shows countdown text while timer is running', () => {
      render(<VerificationCodeScreen {...defaultProps} />);

      expect(screen.getByText('Resend in 59s')).toBeInTheDocument();
    });

    it('shows resend link when countdown is finished', () => {
      const { useCountdown } = jest.requireMock('@rush88/hooks');
      useCountdown.mockReturnValue({
        seconds: 0,
        isFinished: true,
        restart: mockRestart,
      });

      render(<VerificationCodeScreen {...defaultProps} />);

      expect(
        screen.getByRole('button', { name: 'Resend code' }),
      ).toBeInTheDocument();
      expect(screen.queryByText(/Resend in/)).not.toBeInTheDocument();
    });
  });

  describe('Resend functionality', () => {
    it('calls onResend and restarts countdown when resend clicked', async () => {
      const user = userEvent.setup();
      const onResend = jest.fn();

      const { useCountdown } = jest.requireMock('@rush88/hooks');
      useCountdown.mockReturnValue({
        seconds: 0,
        isFinished: true,
        restart: mockRestart,
      });

      render(<VerificationCodeScreen {...defaultProps} onResend={onResend} />);

      const resendButton = screen.getByRole('button', { name: 'Resend code' });
      await user.click(resendButton);

      expect(onResend).toHaveBeenCalledTimes(1);
      expect(mockRestart).toHaveBeenCalledTimes(1);
    });
  });

  describe('formatContact', () => {
    it('formats phone number with international format', () => {
      mockIsValidPhoneNumber.mockReturnValue(true);
      mockParsePhoneNumber.mockReturnValue({
        formatInternational: () => '+1 234 567 8900',
      });

      render(
        <VerificationCodeScreen
          {...defaultProps}
          contactValue="+12345678900"
        />,
      );

      expect(screen.getByText('+1 234 567 8900')).toBeInTheDocument();
    });

    it('returns email as-is', () => {
      mockIsValidPhoneNumber.mockReturnValue(false);

      render(
        <VerificationCodeScreen
          {...defaultProps}
          contactValue="user@domain.com"
        />,
      );

      expect(screen.getByText('user@domain.com')).toBeInTheDocument();
    });

    it('returns original value when parsePhoneNumber returns null', () => {
      mockIsValidPhoneNumber.mockReturnValue(true);
      mockParsePhoneNumber.mockReturnValue(null);

      render(
        <VerificationCodeScreen {...defaultProps} contactValue="+invalid" />,
      );

      expect(screen.getByText('+invalid')).toBeInTheDocument();
    });
  });

  describe('Auto-submit on complete code', () => {
    it('triggers handleSubmit when 6 digits entered', async () => {
      const user = userEvent.setup();
      const onVerify = jest.fn();

      render(<VerificationCodeScreen {...defaultProps} onVerify={onVerify} />);

      const inputs = screen.getAllByRole('textbox');
      // Enter 6 digits
      await user.type(inputs[0], '123456');

      await waitFor(() => {
        expect(onVerify).toHaveBeenCalledWith('123456');
      });
    });
  });

  describe('onVerify callback', () => {
    it('calls onVerify with code when form submitted', async () => {
      const user = userEvent.setup();
      const onVerify = jest.fn();

      render(<VerificationCodeScreen {...defaultProps} onVerify={onVerify} />);

      const inputs = screen.getAllByRole('textbox');
      await user.type(inputs[0], '654321');

      await waitFor(() => {
        expect(onVerify).toHaveBeenCalledWith('654321');
      });
    });
  });
});
