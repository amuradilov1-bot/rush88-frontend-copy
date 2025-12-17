import { HTMLAttributes } from 'react';
import { cn } from '../../utils';
import {
  progressBarContainerVariants,
  progressBarFillVariants,
  progressBarFillStyles,
  progressBarTextVariants,
  ProgressBarContainerVariantsProps,
  ProgressBarFillVariantsProps,
} from './ProgressBar.styles';

export type ProgressBarProps = HTMLAttributes<HTMLDivElement> &
  ProgressBarContainerVariantsProps &
  ProgressBarFillVariantsProps & {
    value: number;
    formatLabel?: (value: number) => string;
  };

export const ProgressBar = ({
  value,
  variant,
  size,
  formatLabel,
  className,
  ...props
}: ProgressBarProps) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  const label = formatLabel
    ? formatLabel(clampedValue)
    : `${Math.round(clampedValue)}%`;

  return (
    <div
      className={cn(progressBarContainerVariants({ size }), className)}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      {...props}
    >
      <div
        className={cn(progressBarFillVariants({ variant }))}
        style={{
          width: `${clampedValue}%`,
          ...progressBarFillStyles[variant || 'primary'],
        }}
      />
      <span
        className={cn(progressBarTextVariants({ size }))}
        style={{ width: `${clampedValue}%` }}
      >
        {label}
      </span>
    </div>
  );
};

export default ProgressBar;
