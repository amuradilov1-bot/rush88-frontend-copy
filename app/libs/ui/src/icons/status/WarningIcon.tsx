import React from 'react';
import { cn } from '../../utils/cn';

export const WarningIcon = ({
  className,
  ...props
}: React.ComponentProps<'svg'>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 75 75"
    fill="none"
    className={cn('text-avatar-primary', className)}
    {...props}
  >
    <path
      d="M37.4999 53.601H37.5367M37.4999 42.3726V31.1441M11.6605 68.5723H63.3391C69.0225 68.5723 72.5638 62.3053 69.7 57.315L43.8607 12.2861C41.019 7.33432 33.9807 7.33432 31.139 12.2861L5.29985 57.315C2.43618 62.3053 5.97721 68.5723 11.6605 68.5723Z"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
