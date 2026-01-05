'use client';

import * as React from 'react';
import { CalendarIcon } from '../../icons';
import { Calendar } from './components/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from './components/Popover';
import { DateRange } from 'react-day-picker';

import {
  datePickerContainer,
  datePickerIcon,
  datePickerInput,
  datePickerWindowOuter,
} from './DatePicker.styles';

type SingleModeProps = {
  mode: 'single';
  value?: Date;
  onSelect: (date: Date | undefined) => void;
};

type RangeModeProps = {
  mode: 'range';
  value?: DateRange;
  onSelect: (range: DateRange | undefined) => void;
};

type DatePickerProps = SingleModeProps | RangeModeProps;

const reformatDate = (value: string) => {
  return value.replace(/\./g, '/');
};

export const DatePicker = ({ onSelect, mode, value }: DatePickerProps) => {
  const [open, setOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState<
    Date | DateRange | undefined
  >(value);

  const formatValue = () => {
    if (!selectedValue) return '';

    if (mode === 'single' && selectedValue instanceof Date) {
      return reformatDate(selectedValue.toLocaleDateString());
    }

    if (mode === 'range' && selectedValue) {
      if (!('from' in selectedValue)) return '';
      const { from, to } = selectedValue;
      const start = from ? from.toLocaleDateString() : '...';
      const end = to ? to.toLocaleDateString() : '...';
      return `${reformatDate(start)} - ${reformatDate(end)}`;
    }

    return '';
  };

  const datepickerOptions =
    mode === 'single'
      ? {
          mode: 'single' as const,
          selected: selectedValue as Date | undefined,
          month: selectedValue as Date | undefined,
          onSelect: (date?: Date) => {
            setSelectedValue(date);
            onSelect(date);
          },
        }
      : {
          mode: 'range' as const,
          selected: selectedValue as DateRange | undefined,
          month: (selectedValue as DateRange | undefined)?.from,
          onSelect: (range?: DateRange) => {
            setSelectedValue(range);
            onSelect(range);
          },
        };

  return (
    <div className={datePickerContainer}>
      <input
        id="date"
        value={formatValue()}
        placeholder="Date"
        className={datePickerInput}
        readOnly
        onKeyDown={e => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <span className={datePickerIcon}>
            <CalendarIcon />
          </span>
        </PopoverTrigger>
        <PopoverContent
          className={datePickerWindowOuter}
          align="end"
          alignOffset={-12}
          sideOffset={4}
        >
          <Calendar
            {...datepickerOptions}
            disabled={{ after: new Date() }}
            navLayout="after"
            footer={formatValue()}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
