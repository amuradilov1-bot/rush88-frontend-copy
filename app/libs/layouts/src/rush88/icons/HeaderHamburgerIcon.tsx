export const HeaderHamburgerIcon = ({
  ...props
}: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="28"
      height="23"
      viewBox="0 0 28 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M4.90909 0H14L14.9091 1.81818H4L4.90909 0Z" fill="white" />
      <path
        d="M4.90909 6.45459H23.0909L24 8.27277H4L4.90909 6.45459Z"
        fill="white"
      />
      <g filter="url(#filter0_d_29441_3729)">
        <path
          d="M4.90909 12.9089H23.0909L24 14.7271H4L4.90909 12.9089Z"
          fill="white"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_29441_3729"
          x="0"
          y="12.9089"
          width="28"
          height="9.81812"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_29441_3729"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_29441_3729"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};
