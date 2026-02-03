import { useState } from 'react';
import { z } from 'zod';
import type { Meta, StoryObj } from '@storybook/react';
import { InputOTP } from './InputOTP';
import { Form } from '../Form';

const meta: Meta<typeof InputOTP.Root> = {
  title: 'Components/InputOTP',
  component: InputOTP.Root,
};

export default meta;
type Story = StoryObj<typeof InputOTP.Root>;

const StandaloneOTP = () => {
  const [value, setValue] = useState('');

  return (
    <div className="space-y-4">
      <InputOTP.Root maxLength={6} value={value} onChange={setValue}>
        <InputOTP.Group>
          <InputOTP.Slot index={0} />
          <InputOTP.Slot index={1} />
          <InputOTP.Slot index={2} />
        </InputOTP.Group>
        <InputOTP.Separator />
        <InputOTP.Group>
          <InputOTP.Slot index={3} />
          <InputOTP.Slot index={4} />
          <InputOTP.Slot index={5} />
        </InputOTP.Group>
      </InputOTP.Root>
      <p className="text-sm text-white">Value: {value}</p>
    </div>
  );
};

export const Default: Story = {
  render: () => <StandaloneOTP />,
};

const schema = z.object({
  verificationCode: z.string().length(6, 'Code must be 6 digits'),
});

const FormIntegration = () => {
  const form = Form.useForm<z.infer<typeof schema>>({
    zodSchema: schema,
    defaultValues: {
      verificationCode: '',
    },
  });

  return (
    <Form.Provider
      form={form}
      onSubmit={data => {
        console.log('Submitted:', data);
      }}
    >
      <Form.AuthCodeInput
        name="verificationCode"
        label="Verification Code"
        description="Enter the 6-digit code sent to your phone"
      />
      <Form.Submit>Verify</Form.Submit>
    </Form.Provider>
  );
};

export const WithForm: Story = {
  render: () => <FormIntegration />,
};

const WithErrorState = () => {
  const form = Form.useForm<z.infer<typeof schema>>({
    zodSchema: schema,
    defaultValues: {
      verificationCode: '123',
    },
  });

  return (
    <Form.Provider
      form={form}
      onSubmit={data => {
        console.log('Submitted:', data);
      }}
    >
      <Form.AuthCodeInput
        name="verificationCode"
        label="Verification Code"
        description="Enter the 6-digit code"
      />
      <Form.Submit>Verify</Form.Submit>
    </Form.Provider>
  );
};

export const WithError: Story = {
  render: () => <WithErrorState />,
};

const FourDigitOTP = () => {
  const schema4 = z.object({
    pin: z.string().length(4, 'PIN must be 4 digits'),
  });

  const form = Form.useForm<z.infer<typeof schema4>>({
    zodSchema: schema4,
    defaultValues: {
      pin: '',
    },
  });

  return (
    <Form.Provider
      form={form}
      onSubmit={data => {
        console.log('Submitted:', data);
      }}
    >
      <Form.AuthCodeInput name="pin" label="Enter PIN" length={4} />
      <Form.Submit>Submit</Form.Submit>
    </Form.Provider>
  );
};

export const FourDigit: Story = {
  render: () => <FourDigitOTP />,
};
