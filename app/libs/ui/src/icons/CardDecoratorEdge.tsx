export const CardDecoratorEdge = ({
  ...props
}: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="5"
      height="22"
      viewBox="0 0 5 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M3 0H5L3 1L1 3L0 22V3L3 0Z" fill="currentColor" />
    </svg>
  );
};
