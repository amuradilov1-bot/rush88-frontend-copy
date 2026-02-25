'use client';

import * as React from 'react';
import { CalendarChevron } from '../../../icons';
import { DayButton, DayPicker, getDefaultClassNames } from 'react-day-picker';
import { cn } from '../../../utils';
import { Button } from '../../Button';

import {
  calendarCaptionLabel,
  calendarDay,
  calendarDayButton,
  calendarDisabled,
  calendarDropdown,
  calendarDropdownRoot,
  calendarDropdowns,
  calendarFooter,
  calendarMonth,
  calendarMonthCaption,
  calendarMonths,
  calendarNavigation,
  calendarNextButton,
  calendarOutside,
  calendarPrevButton,
  calendarRangeEnd,
  calendarRangeStart,
  calendarRoot,
  calendarStyles,
  calendarTable,
  calendarToday,
  calendarWeekday,
  calendarWeekNumber,
} from '../DatePicker.styles';

const Calendar = ({
  className,
  classNames,
  showOutsideDays = false,
  captionLayout = 'label',
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker>) => {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(calendarStyles(), className)}
      captionLayout={captionLayout}
      formatters={{
        formatWeekdayName: date =>
          date.toLocaleString('en-US', { weekday: 'narrow' }),
        formatMonthDropdown: date =>
          date.toLocaleString('en-US', { month: 'short' }),
        ...formatters,
      }}
      classNames={{
        root: cn(calendarRoot, defaultClassNames.root),
        months: cn(calendarMonths, defaultClassNames.months),
        month: cn(calendarMonth, defaultClassNames.month),
        nav: cn(calendarNavigation, defaultClassNames.nav),
        button_previous: cn(
          calendarPrevButton,
          defaultClassNames.button_previous,
        ),
        button_next: cn(calendarNextButton, defaultClassNames.button_next),
        month_caption: cn(
          calendarMonthCaption,
          defaultClassNames.month_caption,
        ),
        dropdowns: cn(calendarDropdowns, defaultClassNames.dropdowns),
        dropdown_root: cn(
          calendarDropdownRoot,
          defaultClassNames.dropdown_root,
        ),
        dropdown: cn(calendarDropdown, defaultClassNames.dropdown),
        caption_label: cn(
          calendarCaptionLabel,
          captionLayout === 'label'
            ? 'text-sm text-[11px] sm:text-[19px]'
            : '[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5',
          defaultClassNames.caption_label,
        ),
        footer: calendarFooter,
        table: calendarTable,
        weekdays: cn('flex mb-0 sm:mb-2', defaultClassNames.weekdays),
        weekday: cn(calendarWeekday, defaultClassNames.weekday),
        week: cn('flex w-full', defaultClassNames.week),
        week_number_header: cn(
          'w-[--cell-size] select-none',
          defaultClassNames.week_number_header,
        ),
        week_number: cn(calendarWeekNumber, defaultClassNames.week_number),
        day: cn(calendarDay, defaultClassNames.day),
        range_start: cn(calendarRangeStart, defaultClassNames.range_start),
        range_middle: cn(' rounded-xs', defaultClassNames.range_middle),
        range_end: cn(calendarRangeEnd, defaultClassNames.range_end),
        today: cn(calendarToday, defaultClassNames.today),
        outside: cn(calendarOutside, defaultClassNames.outside),
        disabled: cn(calendarDisabled, defaultClassNames.disabled),
        hidden: cn('invisible', defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className: rootClassName, rootRef, ...rootProps }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(rootClassName)}
              {...rootProps}
            />
          );
        },
        Chevron: ({
          className: _chevronClassName,
          orientation,
          ..._chevronProps
        }) => {
          if (orientation === 'left') {
            return <CalendarChevron className="scale-x-[-1] transform" />;
          }

          if (orientation === 'right') {
            return <CalendarChevron />;
          }

          return <CalendarChevron />;
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...weekNumberProps }) => {
          return (
            <td {...weekNumberProps}>
              <div className="flex size-[--cell-size] items-center justify-center text-center">
                {children}
              </div>
            </td>
          );
        },
        ...components,
      }}
      {...props}
    />
  );
};

const CalendarDayButton = ({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) => {
  const defaultClassNames = getDefaultClassNames();

  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <Button
      ref={ref}
      variant="tertiary"
      size="sm"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(calendarDayButton, defaultClassNames.day, className)}
      {...props}
    />
  );
};

export { Calendar, CalendarDayButton };
