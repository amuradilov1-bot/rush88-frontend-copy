import { z } from 'zod';
import { Form } from './Form';
import { useEffect } from 'react';
import { Input } from '../Input';
import { Meta, StoryObj } from '@storybook/react';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  country: z.string().min(1, 'Please select a country'),
});

const options = [
  { label: 'Poland', value: 'PL' },
  { label: 'Germany', value: 'DE' },
  { label: 'USA', value: 'US' },
];

const FormComponent = ({
  emailDescription,
  emailError,
  passwordDescription,
  passwordError,
  countryDescription,
  countryError,
}: {
  passwordDescription?: string;
  emailDescription?: string;
  countryDescription?: string;
  emailError?: string;
  passwordError?: string;
  countryError?: string;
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

  useEffect(() => {
    if (countryError) {
      setError('country', { type: 'custom', message: countryError });
    } else {
      clearErrors('country');
    }
  }, [clearErrors, countryError, setError]);

  return (
    <div>
      <Form.Provider
        onSubmit={data => {
          console.log(data);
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

        <Form.Select
          name="country"
          label="Country"
          description={countryDescription}
          selectProps={{
            options,
            placeholder: 'Select a country',
          }}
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
    countryDescription: '',
    passwordError: '',
    emailError: '',
    countryError: '',
  },
};
