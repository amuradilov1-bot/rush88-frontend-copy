export const SecondaryVectorBottom = ({
  ...props
}: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="81"
      height="2"
      viewBox="0 0 81 2"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M80.1433 0H0V1.16858H80.1433V0Z"
        fill="url(#paint0_linear_28503_73410)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_28503_73410"
          x1="0.0330465"
          y1="0.547771"
          x2="80.143"
          y2="0.547771"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D88B47" stopOpacity="0" />
          <stop offset="0.517" stopColor="#FFB006" />
          <stop offset="1" stopColor="#D88B47" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};
