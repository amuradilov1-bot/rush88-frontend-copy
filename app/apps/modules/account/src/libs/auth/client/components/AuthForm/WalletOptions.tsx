import { Text, cn } from '@rush88/ui';
import { WalletOption } from './types';

type WalletOptionsProps = {
  options: WalletOption[];
  containerClassName: string;
  buttonClassName: string;
  badgeContainerClassName: string;
  labelClassName: string;
  ariaLabelTemplate: (label: string) => string;
  onItemClick?: (option: WalletOption) => void;
};

export const WalletOptions = ({
  options,
  containerClassName,
  buttonClassName,
  badgeContainerClassName,
  labelClassName,
  ariaLabelTemplate,
  onItemClick,
}: WalletOptionsProps) => (
  <section className={cn(containerClassName)}>
    {options.map(option => (
      <button
        key={option.label}
        type="button"
        className={cn(buttonClassName)}
        aria-label={ariaLabelTemplate(option.label)}
        onClick={() => onItemClick?.(option)}
      >
        <span className={cn(badgeContainerClassName)}>{option.badge}</span>
        <Text variant="bodySm" className={cn(labelClassName)}>
          {option.label}
        </Text>
      </button>
    ))}
  </section>
);
