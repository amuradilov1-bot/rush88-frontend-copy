import type { Meta, StoryObj } from '@storybook/react';
import { PhoneNumberInput } from './PhoneNumberInput';

const meta: Meta<typeof PhoneNumberInput> = {
  title: 'Components/PhoneNumberInput',
  component: PhoneNumberInput,
};

export default meta;
type Story = StoryObj<typeof PhoneNumberInput>;

export const PhoneNumber: Story = {
  args: {
    placeholder: 'Phone number',
    onCountryCodeChange: val => {
      console.log(val);
    },
    onInputChange: val => {
      console.log(val);
    },
    countryCode: 'US',
    value: null,
  },
};
