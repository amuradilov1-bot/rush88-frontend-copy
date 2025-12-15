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
};

export type ToggleProps = ToggleContainerVariantsProps & {
  options: ToggleOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export const Toggle = ({
  options,
  value,
  onChange,
  className,
  variant = 'primary',
  size = 'md',
}: ToggleProps) => {
  return (
    <div className={cn(toggleContainerVariants({ variant }), className)}>
      {options.map(option => {
        const isActive = value === option.value;

        return (
          <div
            key={option.value}
            className={cn(
              toggleItemVariants({ variant, size, active: isActive }),
            )}
            onClick={() => onChange(option.value)}
          >
            {isActive && (
              <>
                <PrimaryVectorTop className="absolute top-0 left-0 w-full h-auto pointer-events-none" />
                <PrimaryVectorBottom className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-auto pointer-events-none" />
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
