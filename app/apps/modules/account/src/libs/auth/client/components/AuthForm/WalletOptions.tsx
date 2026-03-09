import { Text, cn } from '@rush88/ui';
import { WalletOption } from './types';

type WalletOptionsProps = {
  options: WalletOption[];
  containerClassName: string;
  buttonClassName: string;
  badgeContainerClassName: string;
  labelClassName: string;
  onItemClick?: (option: WalletOption) => void;
};

export const WalletOptions = ({
  options,
  containerClassName,
  buttonClassName,
  badgeContainerClassName,
  labelClassName,
  onItemClick,
}: WalletOptionsProps) => (
  <section className={cn(containerClassName)}>
    {options.map(option => (
      <button
        key={option.label}
        type="button"
        className={cn(buttonClassName)}
        aria-label={option.ariaLabel}
        onClick={() => onItemClick?.(option)}
        data-testid={`account-wallet-${option.label.toLowerCase().replace(/\s+/g, '-')}-button`}
      >
        <span className={cn(badgeContainerClassName)}>{option.badge}</span>
        <Text variant="bodySm" className={cn(labelClassName)}>
          {option.label}
        </Text>
      </button>
    ))}
  </section>
);
