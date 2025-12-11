export const PrimaryVectorBottom = ({
  ...props
}: React.ComponentProps<'svg'>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 65 2"
      fill="none"
      {...props}
    >
      <path
        d="M64.3973 0H0V1.06383H64.3973V0Z"
        fill={`url(#paint0_linear)`}
        fillOpacity="0.56"
      />
      <defs>
        <linearGradient
          id={`paint0_linear`}
          x1="0.0265537"
          y1="0.498671"
          x2="64.3971"
          y2="0.498671"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0A6C3B" />
          <stop offset="0.517" stopColor="#7AFC4E" />
          <stop offset="1" stopColor="#0A6C3B" />
        </linearGradient>
      </defs>
    </svg>
  );
};
