export const LockIcon = ({ ...props }: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="8"
      height="10"
      viewBox="0 0 8 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect y="3.5" width="8" height="6" rx="1" fill="currentColor" />
      <path
        d="M2.04767 4.5C1.88504 3.16667 2.04767 0.5 3.99925 0.5C5.95083 0.5 6.11472 3.16667 5.95271 4.5"
        stroke="currentColor"
      />
    </svg>
  );
};
