import { z } from 'zod';
import { Form } from './Form';
import { useEffect } from 'react';
import { Input } from '../Input';
import { Meta, StoryObj } from '@storybook/react';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const FormComponent = ({
  emailDescription,
  emailError,
  passwordDescription,
  passwordError,
}: {
  passwordDescription?: string;
  emailDescription?: string;
  emailError?: string;
  passwordError?: string;
}) => {
  const form = Form.useForm<z.infer<typeof schema>>({
    zodSchema: schema,
  });

  const { setError, clearErrors } = form;

  useEffect(() => {
    if (emailError) {
      setError('email', { type: 'custom', message: emailError });
    } else {
      clearErrors('email');
    }
  }, [clearErrors, emailError, setError]);

  useEffect(() => {
    if (passwordError) {
      setError('password', { type: 'custom', message: passwordError });
    } else {
      clearErrors('password');
    }
  }, [clearErrors, passwordError, setError]);

  return (
    <div className="">
      <Form.Provider
        onSubmit={() => {
          return;
        }}
        form={form}
      >
        <Form.Input
          name="email"
          inputProps={{ type: 'email' }}
          label="Email"
          description={emailDescription}
        />

        <Form.Input
          name="password"
          type={Input.Password}
          label="Password"
          description={passwordDescription}
        />

        <Form.Submit>Sign in</Form.Submit>
      </Form.Provider>
    </div>
  );
};

const meta = {
  title: 'Components/Form',
  component: FormComponent,
} satisfies Meta<typeof FormComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    passwordDescription: '',
    emailDescription: '',
    passwordError: '',
    emailError: '',
  },
};
