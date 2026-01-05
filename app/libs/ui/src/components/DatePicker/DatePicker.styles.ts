import { clsx } from 'clsx';
import { cva } from 'class-variance-authority';

export const datePickerContainer = 'relative flex bg-tertiary-900 rounded-sm';

export const datePickerInput =
  'bg-background pr-10 text-[12px] sm:text-[14px] text-tertiary-100 p-2.5 font-medium placeholder-tertiary-100 w-full';

export const datePickerIcon = 'absolute inset-y-0 right-3 flex items-center';

export const datePickerWindowOuter = 'w-full overflow-hidden p-0';

export const datePickerWindow =
  'z-50 w-72 rounded-md bg-popover p-2 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-popover-content-transform-origin]';

export const calendarStyles = cva(
  clsx(
    'flex flex-col-reverse group/calendar px-[6px] py-[10px] sm:px-[34px] sm:py-[28px] min-w-full bg-tertiary-600 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent',
    String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
    String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
  ),
);

export const calendarRoot = 'w-fit';

export const calendarMonths = 'relative flex flex-col gap-4 md:flex-row';

export const calendarMonth = 'flex w-full flex-col gap-1 sm:gap-5';

export const calendarNavigation =
  'absolute inset-x-0 -top-0.5 sm:-top-1.5 flex w-full items-center justify-between gap-1';

export const calendarPrevButton =
  'h-[--cell-size] w-[--cell-size] select-none p-0 aria-disabled:opacity-50 bg-transparent hover:bg-transparent text-tertiary-800 hover:text-tertiary-100 [&>svg]:w-[20px] [&>svg]:h-[20px] sm:[&>svg]:w-[40px] sm:[&>svg]:h-[40px]';

export const calendarNextButton =
  'h-[--cell-size] w-[--cell-size] select-none p-0 aria-disabled:opacity-50 bg-transparent hover:bg-transparent text-tertiary-800 hover:text-tertiary-100 [&>svg]:w-[20px] [&>svg]:h-[20px] sm:[&>svg]:w-[40px] sm:[&>svg]:h-[40px]';

export const calendarMonthCaption =
  'flex h-[--cell-size] w-full items-center justify-center px-[--cell-size]';

export const calendarDropdowns =
  'flex h-[--cell-size] w-full items-center justify-center gap-1.5 text-sm font-medium';

export const calendarDropdownRoot =
  'has-focus:border-ring shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border';

export const calendarDropdown = 'bg-popover absolute inset-0 opacity-0';

export const calendarCaptionLabel = 'select-none font-medium text-white';

export const calendarFooter =
  'text-[11px] font-semibold text-white mb-2 sm:mb-5 text-center sm:text-[19px]';

export const calendarTable = 'w-full border-collapse';

export const calendarWeekday =
  'text-muted-foreground flex-1 select-none text-[10px] sm:text-[15px] text-white';

export const calendarWeekNumber =
  'text-muted-foreground select-none text-[0.8rem]';

export const calendarDay =
  'group/day bg-tertiary-320 rounded-xs relative aspect-square h-full w-full select-none p-0 text-center m-[2px] sm:m-[4px]';

export const calendarRangeStart = 'bg-gradient-primary-150 rounded-xs';

export const calendarRangeEnd = 'bg-gradient-primary-150 rounded-xs';

export const calendarToday =
  'bg-accent text-accent-foreground data-[selected=true]:rounded-none';

export const calendarOutside =
  'text-muted-foreground aria-selected:text-muted-foreground opacity-50';

export const calendarDisabled = 'text-muted-foreground opacity-50';

export const calendarDayButton =
  'data-[selected-single=true]:bg-gradient-primary-150 data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-[--cell-size] flex-col gap-1 font-bold leading-none data-[range-end=true]:rounded-xs data-[range-middle=true]:rounded-xs data-[range-start=true]:rounded-xs group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[1px] [&>span]:text-xs [&>span]:opacity-70 bg-transparent data-[range-end=true]:hover:bg-transparent data-[range-start=true]:hover:bg-transparent min-w-[17px] min-h-[17px] sm:min-w-[37px] sm:min-h-[37px] text-[10px] sm:text-[15px] font-bold m-0 p-0';
