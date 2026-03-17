import { act, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { z } from 'zod';
import { Form } from '@casino/ui';
import { AuthLoginMethod } from '@casino/api';
import { Fields, FieldsProps } from './Fields';
import { AuthSigningProcessMethod } from '@/libs/auth/shared/types';
import { useEffect } from 'react';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const schema = z.object({
  email: z.string().optional(),
  phone: z.string().optional(),
  countryCode: z.string().optional(),
  password: z.string().optional(),
});

let formRef: ReturnType<typeof Form.useForm>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const form = Form.useForm({ zodSchema: schema });
  useEffect(() => {
    formRef = form;
  });
  return (
    <Form.Provider
      form={form}
      onSubmit={() => {
        // no-op
      }}
    >
      {children}
    </Form.Provider>
  );
};

const defaultProps: FieldsProps = {
  signingProcessMethod: AuthSigningProcessMethod.password,
  loginMethod: AuthLoginMethod.email,
  labels: {
    email: 'Email Label',
    phone: 'Phone Label',
    password: 'Password Label',
  },
  placeholders: {
    email: 'Enter email',
    phone: 'Enter phone',
    password: 'Enter password',
  },
  ariaLabels: {
    submitEmail: 'Submit email',
    submitPhone: 'Submit phone',
  },
  theme: {
    fieldLabelClassName: 'test-label-class',
    fieldSeparatorClassName: 'test-separator-class',
  },
};

const renderFields = (props: Partial<FieldsProps> = {}) => {
  return render(
    <TestWrapper>
      <Fields {...defaultProps} {...props} />
    </TestWrapper>,
  );
};

describe('Fields', () => {
  describe('Email/phone field switching', () => {
    it('shows email label when loginMethod is email', () => {
      renderFields({ loginMethod: AuthLoginMethod.email });

      expect(screen.getByText('Email Label')).toBeInTheDocument();
      expect(screen.queryByText('Phone Label')).not.toBeInTheDocument();
    });

    it('shows phone label when loginMethod is phone', () => {
      renderFields({ loginMethod: AuthLoginMethod.phone });

      expect(screen.getByText('Phone Label')).toBeInTheDocument();
      expect(screen.queryByText('Email Label')).not.toBeInTheDocument();
    });

    it('renders email input when loginMethod is email', () => {
      renderFields({ loginMethod: AuthLoginMethod.email });

      expect(screen.getByPlaceholderText('Enter email')).toBeInTheDocument();
      expect(
        screen.queryByPlaceholderText('Enter phone'),
      ).not.toBeInTheDocument();
    });

    it('renders phone input when loginMethod is phone', () => {
      renderFields({ loginMethod: AuthLoginMethod.phone });

      expect(screen.getByPlaceholderText('Enter phone')).toBeInTheDocument();
      expect(
        screen.queryByPlaceholderText('Enter email'),
      ).not.toBeInTheDocument();
    });
  });

  describe('Password visibility (OTP hides it)', () => {
    it('shows password field when signingProcessMethod is password', () => {
      renderFields({
        signingProcessMethod: AuthSigningProcessMethod.password,
      });

      expect(screen.getByPlaceholderText('Enter password')).toBeInTheDocument();
    });

    it('hides password field when signingProcessMethod is otp', () => {
      renderFields({ signingProcessMethod: AuthSigningProcessMethod.otp });

      expect(
        screen.queryByPlaceholderText('Enter password'),
      ).not.toBeInTheDocument();
    });
  });

  describe('Submit button enable/disable logic', () => {
    describe('Email submit button', () => {
      it('shows submit button when email valid and no error', async () => {
        renderFields({
          loginMethod: AuthLoginMethod.email,
        });

        await act(async () => {
          formRef.setValue('email', 'test@example.com');
        });

        await waitFor(() => {
          expect(
            screen.getByRole('button', { name: 'Submit email' }),
          ).toBeInTheDocument();
        });
      });

      it('hides submit button when email is empty', () => {
        renderFields({
          loginMethod: AuthLoginMethod.email,
        });

        expect(
          screen.queryByRole('button', { name: 'Submit email' }),
        ).not.toBeInTheDocument();
      });

      it('hides submit button when emailError is present', async () => {
        renderFields({
          loginMethod: AuthLoginMethod.email,
        });

        await act(async () => {
          formRef.setValue('email', 'test@example.com');
          formRef.setError('email', { message: 'Invalid email' });
        });

        await waitFor(() => {
          expect(
            screen.queryByRole('button', { name: 'Submit email' }),
          ).not.toBeInTheDocument();
        });
      });
    });

    describe('Phone submit button', () => {
      it('shows submit button when phone and countryCode valid and no error', async () => {
        renderFields({
          loginMethod: AuthLoginMethod.phone,
        });

        await act(async () => {
          formRef.setValue('phone', '1234567890');
          formRef.setValue('countryCode', '+1');
        });

        await waitFor(() => {
          expect(
            screen.getByRole('button', { name: 'Submit phone' }),
          ).toBeInTheDocument();
        });
      });

      it('hides submit button when phone is empty', () => {
        renderFields({
          loginMethod: AuthLoginMethod.phone,
        });

        expect(
          screen.queryByRole('button', { name: 'Submit phone' }),
        ).not.toBeInTheDocument();
      });

      it('hides submit button when countryCode is empty', async () => {
        renderFields({
          loginMethod: AuthLoginMethod.phone,
        });

        await act(async () => {
          formRef.setValue('phone', '1234567890');
        });

        await waitFor(() => {
          expect(
            screen.queryByRole('button', { name: 'Submit phone' }),
          ).not.toBeInTheDocument();
        });
      });

      it('hides submit button when phoneError is present', async () => {
        renderFields({
          loginMethod: AuthLoginMethod.phone,
        });

        await act(async () => {
          formRef.setValue('phone', '1234567890');
          formRef.setValue('countryCode', '+1');
          formRef.setError('phone', { message: 'Invalid phone' });
        });

        await waitFor(() => {
          expect(
            screen.queryByRole('button', { name: 'Submit phone' }),
          ).not.toBeInTheDocument();
        });
      });
    });

    describe('Password submit button', () => {
      it('shows password submit button when password valid and no error', async () => {
        renderFields({
          signingProcessMethod: AuthSigningProcessMethod.password,
          loginMethod: AuthLoginMethod.email,
        });

        await act(async () => {
          formRef.setValue('password', 'password123');
        });

        await waitFor(() => {
          const passwordInput = screen.getByPlaceholderText('Enter password');
          expect(passwordInput).toBeInTheDocument();

          // Email submit button should NOT appear (email is empty)
          const allButtons = screen.getAllByRole('button');
          expect(allButtons).toHaveLength(1);
        });
      });

      it('shows both email and password submit buttons when both valid', async () => {
        renderFields({
          signingProcessMethod: AuthSigningProcessMethod.password,
          loginMethod: AuthLoginMethod.email,
        });

        await act(async () => {
          formRef.setValue('email', 'test@example.com');
          formRef.setValue('password', 'password123');
        });

        await waitFor(() => {
          expect(
            screen.getByRole('button', { name: 'Submit email' }),
          ).toBeInTheDocument();

          const allButtons = screen.getAllByRole('button');
          expect(allButtons).toHaveLength(2);
        });
      });

      it('hides password submit button when password is empty', () => {
        renderFields({
          signingProcessMethod: AuthSigningProcessMethod.password,
          loginMethod: AuthLoginMethod.email,
        });

        const submitButtons = screen.queryAllByRole('button');
        expect(submitButtons).toHaveLength(0);
      });

      it('hides password submit button when passwordError is present', async () => {
        renderFields({
          signingProcessMethod: AuthSigningProcessMethod.password,
          loginMethod: AuthLoginMethod.email,
        });

        await act(async () => {
          formRef.setValue('password', 'password123');
          formRef.setError('password', { message: 'Password too weak' });
        });

        await waitFor(() => {
          // No submit buttons should appear (email empty, password has error)
          const submitButtons = screen.queryAllByRole('button');
          expect(submitButtons).toHaveLength(0);
        });
      });

      it('hides password submit when OTP method selected', async () => {
        renderFields({
          signingProcessMethod: AuthSigningProcessMethod.otp,
          loginMethod: AuthLoginMethod.email,
        });

        await act(async () => {
          formRef.setValue('email', 'test@example.com');
        });

        await waitFor(() => {
          // Only email submit button should show (password field is hidden in OTP mode)
          const allButtons = screen.getAllByRole('button');
          expect(allButtons).toHaveLength(1);
          expect(
            screen.getByRole('button', { name: 'Submit email' }),
          ).toBeInTheDocument();
        });
      });
    });
  });
});
