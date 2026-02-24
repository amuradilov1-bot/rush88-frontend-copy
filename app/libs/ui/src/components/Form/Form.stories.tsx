import { z } from 'zod';
import { Form } from './Form';
import { useEffect } from 'react';
import { Input } from '../Input';
import { Meta, StoryObj } from '@storybook/react';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  country: z.string().min(1, 'Please select a country'),
  interests: z.array(z.string()).optional(),
  terms: z.boolean().refine(val => val === true, 'You must accept terms'),
});

const options = [
  { label: 'Poland', value: 'PL' },
  { label: 'Germany', value: 'DE' },
  { label: 'USA', value: 'US' },
];

const interestOptions = [
  { label: 'Sports', value: 'sports' },
  { label: 'Music', value: 'music' },
  { label: 'Movies', value: 'movies' },
  { label: 'Technology', value: 'tech' },
  { label: 'Cooking', value: 'cooking' },
];

const FormComponent = ({
  emailDescription,
  emailError,
  passwordDescription,
  passwordError,
  countryDescription,
  countryError,
  interestsDescription,
  interestsError,
  termsDescription,
  termsError,
}: {
  passwordDescription?: string;
  emailDescription?: string;
  countryDescription?: string;
  interestsDescription?: string;
  termsDescription?: string;
  emailError?: string;
  passwordError?: string;
  countryError?: string;
  interestsError?: string;
  termsError?: string;
}) => {
  const form = Form.useForm<z.infer<typeof schema>>({
    zodSchema: schema,
    defaultValues: {
      interests: [],
      terms: false,
    },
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

  useEffect(() => {
    if (interestsError) {
      setError('interests', { type: 'custom', message: interestsError });
    } else {
      clearErrors('interests');
    }
  }, [clearErrors, interestsError, setError]);

  useEffect(() => {
    if (termsError) {
      setError('terms', { type: 'custom', message: termsError });
    } else {
      clearErrors('terms');
    }
  }, [clearErrors, termsError, setError]);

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

        <span className="font-bold text-white">FieldInput</span>

        <Form.FieldInput
          name="password"
          type={Input.Password}
          label="Current Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          prefixElement={<button>Prefix</button>}
        />

        <Form.Divider label="or" />

        <span className="font-bold text-white">AuthCodeInput</span>

        <Form.AuthCodeInput name="authCode" />

        <Form.Select
          name="country"
          label="Country"
          description={countryDescription}
          selectProps={{
            options,
            placeholder: 'Select a country',
          }}
          errorVariant="snackbar"
        />

        <Form.Combobox
          name="interests"
          label="Interests"
          description={interestsDescription}
          comboboxProps={{
            options: interestOptions,
            placeholder: 'Select interests',
            emptyListLabel: 'No interests found',
            selectedItemsLabel: 'Interests selected',
          }}
          labelSuffix="*optional"
        />

        <Form.Checkbox
          name="terms"
          label="Accept terms and conditions"
          description={termsDescription}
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
    interestsDescription: '',
    termsDescription: '',
    passwordError: '',
    emailError: '',
    countryError: '',
    interestsError: '',
    termsError: '',
  },
};
