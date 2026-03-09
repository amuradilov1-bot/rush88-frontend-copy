'use client';
import { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { KEYBOARD_KEYS } from '@rush88/constants';
import { cn } from '../../utils';
import {
  selectCardVariants,
  SelectCardVariantsProps,
} from './SelectCard.styles';
import { Text } from '../Text';
import { Switch } from '../Switch';

export type SelectCardProps = Omit<HTMLAttributes<HTMLDivElement>, 'onToggle'> &
  SelectCardVariantsProps & {
    disabled?: boolean;
    icon: ReactNode;
    text: string;
    value: string;
    active?: boolean;
    withActiveStatus?: boolean;
    onToggle?: (checked: boolean) => void;
    toggleChecked?: boolean;
    valueClassName?: string;
    label?: string;
  };

const SelectCardLabel = ({
  children,
  className,
}: {
  children: string;
  className?: string;
}) => (
  <Text
    variant="bodyXs"
    className={cn(
      'text-brand-text-100 hidden text-xs font-medium sm:block',
      className,
    )}
  >
    {children}
  </Text>
);

export const SelectCard = ({
  className,
  variant,
  active,
  icon,
  text,
  value,
  withActiveStatus,
  onToggle,
  toggleChecked,
  valueClassName,
  label,
  disabled,
  onClick,
  ...props
}: SelectCardProps) => (
  <>
    {/* div instead of button: Switch renders a <button> inside, nesting buttons is invalid HTML */}
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      className={cn(selectCardVariants({ variant, active }), className)}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
        if (e.target !== e.currentTarget) return;
        if (
          !disabled &&
          (e.key === KEYBOARD_KEYS.ENTER || e.key === KEYBOARD_KEYS.SPACE)
        ) {
          e.preventDefault();
          onClick?.(e as unknown as MouseEvent<HTMLDivElement>);
        }
      }}
      {...props}
    >
      <section className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <Text variant="bodySm" className="font-extrabold text-white">
            {text}
          </Text>
        </div>
        <Text
          variant="bodySm"
          className={cn('font-medium break-all text-white', valueClassName)}
        >
          {value}
        </Text>
      </section>
      {onToggle && (
        <div className="flex self-end">
          <Switch
            checked={toggleChecked}
            onCheckedChange={checked => onToggle(checked)}
            onClick={(e: MouseEvent<HTMLButtonElement>) => e.stopPropagation()}
          />
        </div>
      )}
      {withActiveStatus && (
        <section className="absolute top-2 right-3 flex items-center gap-1 sm:right-2 sm:gap-3">
          {label && <SelectCardLabel>{label}</SelectCardLabel>}
          <span
            className={cn(
              'h-2 w-2 rounded-full transition-colors duration-200',
              active ? 'bg-primary-1400' : 'bg-tertiary-440',
            )}
          />
        </section>
      )}
      {!withActiveStatus && label && (
        <SelectCardLabel className="absolute top-2 right-3">
          {label}
        </SelectCardLabel>
      )}
    </div>
  </>
);
