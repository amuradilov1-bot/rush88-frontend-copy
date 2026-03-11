import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { DisplayModeControls } from './DisplayModeControls';
import { DisplayMode, FiatCurrency } from '@/libs/wallet/shared/types';

jest.mock('framer-motion', () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  LayoutGroup: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    div: ({
      children,
      layout,
      transition,
      ...props
    }: React.HTMLAttributes<HTMLDivElement> & {
      layout?: unknown;
      transition?: unknown;
    }) => <div {...props}>{children}</div>,
    label: ({
      children,
      layout,
      animate,
      initial,
      transition,
      ...props
    }: React.HTMLAttributes<HTMLLabelElement> & {
      layout?: unknown;
      animate?: unknown;
      initial?: unknown;
      transition?: unknown;
    }) => <label {...props}>{children}</label>,
  },
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { resolvedLanguage: 'en' },
  }),
}));

jest.mock('@rush88/ui', () => ({
  cn: (...args: unknown[]) => args.filter(Boolean).join(' '),
  Switch: ({
    checked,
    onCheckedChange,
  }: {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
  }) => (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
    />
  ),
  Select: ({
    value,
    onValueChange,
    options,
    placeholder,
  }: {
    value?: string;
    onValueChange?: (v: string) => void;
    options: { value: string; label: string }[];
    placeholder?: string;
  }) => (
    <div data-testid="fiat-select" data-value={value}>
      <span>{placeholder}</span>
      {options.map(opt => (
        <button key={opt.value} onClick={() => onValueChange?.(opt.value)}>
          {opt.label}
        </button>
      ))}
    </div>
  ),
  Text: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  ),
}));

describe('DisplayModeControls', () => {
  const defaultProps = {
    displayMode: DisplayMode.crypto,
    fiatCurrency: FiatCurrency.EUR,
    onDisplayModeChange: jest.fn(),
    onFiatCurrencyChange: jest.fn(),
  };

  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
      })),
    });
    jest.clearAllMocks();
  });

  it('renders Switch component', () => {
    render(<DisplayModeControls {...defaultProps} />);
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });

  it('fiat Select is hidden when displayMode is crypto', () => {
    render(
      <DisplayModeControls
        {...defaultProps}
        displayMode={DisplayMode.crypto}
      />,
    );
    expect(screen.queryByTestId('fiat-select-wrapper')).not.toBeInTheDocument();
  });

  it('fiat Select is visible when displayMode is fiat', () => {
    render(
      <DisplayModeControls {...defaultProps} displayMode={DisplayMode.fiat} />,
    );
    expect(screen.getByTestId('fiat-select-wrapper')).toBeInTheDocument();
  });
});
