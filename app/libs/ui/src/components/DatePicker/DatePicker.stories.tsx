import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from './DatePicker';
import { DateRange } from 'react-day-picker';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

const DATE_RANGE: DateRange = {
  from: new Date(2025, 10, 11),
  to: new Date(2025, 10, 20),
};

export const Single: Story = {
  args: {
    mode: 'single',
    onSelect: (date: Date | undefined) => console.log(date),
    value: new Date(2025, 4, 20),
  },
};

export const Range: Story = {
  args: {
    mode: 'range',
    onSelect: (range: DateRange | undefined) => console.log(range),
    value: DATE_RANGE,
  },
};
