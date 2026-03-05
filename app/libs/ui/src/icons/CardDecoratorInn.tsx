export const CardDecoratorInn = ({ ...props }: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="3"
      height="19"
      viewBox="0 0 3 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0 3L3 0V2L2 3V16L3 17V19L0 16V3Z" fill="currentColor" />
    </svg>
  );
};
