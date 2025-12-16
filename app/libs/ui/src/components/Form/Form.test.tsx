import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';

import { Form } from './Form';
import { Input } from '../Input';

describe('Form', () => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(12),
  });

  const TestForm = ({ onSubmit }: { onSubmit: jest.Mock }) => {
    const form = Form.useForm<z.infer<typeof schema>>({ zodSchema: schema });
    return (
      <Form.Provider form={form} onSubmit={onSubmit}>
        <Form.Input
          name="email"
          inputProps={{ type: 'email', placeholder: 'Email' }}
          label="Email"
        />
        <Form.Input name="password" type={Input.Password} label="Password" />
        <Form.Submit>Submit</Form.Submit>
      </Form.Provider>
    );
  };

  const setup = (onSubmit: jest.Mock = jest.fn()) => {
    render(<TestForm onSubmit={onSubmit} />);

    const email = screen.getByPlaceholderText('Email');
    const password = screen.getByLabelText('Password');
    const submit = screen.getByRole('button', { name: /submit/i });

    return { email, password, submit, onSubmit };
  };

  it('renders the form with fields and a submit button', () => {
    const { email, password, submit } = setup();

    expect(email).toBeInTheDocument();
    expect(password).toBeInTheDocument();
    expect(submit).toBeInTheDocument();
  });

  it('shows validation error for a too-short password and does not call onSubmit', async () => {
    const user = userEvent.setup();
    const { email, password, submit, onSubmit } = setup();

    await user.type(email, 'example@blurify.com');
    await user.type(password, 'short');
    await user.click(submit);

    expect(password).toHaveAttribute('aria-invalid', 'true');
    expect(password).toHaveAttribute(
      'aria-describedby',
      expect.stringContaining('-error'),
    );

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with valid values', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    const { email, password, submit } = setup(onSubmit);

    await user.type(email, 'example@blurify.com');
    await user.type(password, 'password123!@#');
    await user.click(submit);

    expect(onSubmit).toHaveBeenCalledTimes(1);

    const [values] = onSubmit.mock.calls[0];
    expect(values).toEqual({
      email: 'example@blurify.com',
      password: 'password123!@#',
    });
  });
});
