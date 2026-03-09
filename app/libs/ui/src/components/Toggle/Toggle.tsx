import { cn } from '../../utils';
import {
  toggleContainerVariants,
  toggleItemVariants,
  ToggleContainerVariantsProps,
} from './Toggle.styles';
import { PrimaryVectorTop, PrimaryVectorBottom } from '../../icons';

export type ToggleOption = {
  value: string;
  label: string;
  testId?: string;
};

export type ToggleProps = ToggleContainerVariantsProps & {
  options: ToggleOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  optionClassName?: string;
  activeOptionClassName?: string;
  disableNativeActiveStyles?: boolean;
};

export const Toggle = ({
  options,
  value,
  onChange,
  className,
  optionClassName,
  activeOptionClassName,
  variant = 'primary',
  size = 'md',
  disableNativeActiveStyles = false,
}: ToggleProps) => {
  return (
    <div className={cn(toggleContainerVariants({ variant }), className)}>
      {options.map(option => {
        const isActive = value === option.value;

        return (
          <div
            key={option.value}
            data-testid={option.testId}
            className={cn(
              toggleItemVariants({ variant, size, active: isActive }),
              optionClassName,
              isActive && activeOptionClassName,
            )}
            onClick={() => onChange(option.value)}
          >
            {isActive && !disableNativeActiveStyles && (
              <>
                <PrimaryVectorTop className="pointer-events-none absolute top-0 left-0 h-auto w-full" />
                <PrimaryVectorBottom className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[60%] -translate-x-1/2" />
              </>
            )}
            {option.label}
          </div>
        );
      })}
    </div>
  );
};

export default Toggle;
