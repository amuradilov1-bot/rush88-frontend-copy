import { SVGAttributes } from 'react';
import { cn } from '../../utils';
import {
  spinnerVariants,
  spinnerColorStyles,
  SpinnerVariantsProps,
} from './Spinner.styles';

export type SpinnerProps = Omit<SVGAttributes<SVGSVGElement>, 'color'> &
  SpinnerVariantsProps & {
    ariaLabel?: string;
  };

export const Spinner = ({
  size,
  color = 'primary',
  className,
  ariaLabel = 'Loading',
  ...props
}: SpinnerProps) => {
  const colorStyle = spinnerColorStyles[color || 'primary'];

  return (
    <svg
      className={cn(spinnerVariants({ size, color }), className)}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="status"
      aria-label={ariaLabel}
      {...props}
    >
      <defs>
        <linearGradient
          id="spinner-gradient-primary"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="var(--color-primary-100)" />
          <stop
            offset="100%"
            stopColor="var(--color-primary-100)"
            stopOpacity="0"
          />
        </linearGradient>
        <linearGradient
          id="spinner-gradient-secondary"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="var(--color-secondary-100)" />
          <stop
            offset="100%"
            stopColor="var(--color-secondary-100)"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>
      <g>
        <circle
          cx="25"
          cy="25"
          r="20"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="50 75"
          style={colorStyle}
        />
        <circle
          cx="25"
          cy="25"
          r="20"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="50 75"
          transform="rotate(120 25 25)"
          style={colorStyle}
        />
        <circle
          cx="25"
          cy="25"
          r="20"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="50 75"
          transform="rotate(240 25 25)"
          style={colorStyle}
        />
      </g>
    </svg>
  );
};

export default Spinner;
