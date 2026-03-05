export const CardDecoratorOut = ({ ...props }: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="7"
      height="100%"
      viewBox="0 0 7 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M0 3L3 0H7L3 4V21L7 25H3L0 22V3Z" fill="currentColor" />
    </svg>
  );
};
