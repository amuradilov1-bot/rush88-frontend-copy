export const ETHIcon = ({ ...props }: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_28056_305639)">
        <path
          d="M7.5 15C11.6421 15 15 11.6421 15 7.5C15 3.35786 11.6421 0 7.5 0C3.35786 0 0 3.35786 0 7.5C0 11.6421 3.35786 15 7.5 15Z"
          fill="#0B0B0B"
        />
        <g filter="url(#filter0_d_28056_305639)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4.55859 7.63044L7.59049 9.42278V2.59961L4.55859 7.63044Z"
            fill="#8C8C8C"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.58594 2.59961V9.42278L10.6178 7.63044L7.58594 2.59961Z"
            fill="#343434"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.59069 6.25195L4.55859 7.62991L7.59049 9.42225L10.6226 7.63011L7.59069 6.25195Z"
            fill="#151515"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.59069 6.25195L4.55859 7.62991L7.59049 9.42225L7.59069 6.25195Z"
            fill="#393939"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4.55859 8.20703L7.59049 12.4797V9.99837L4.55859 8.20703Z"
            fill="#8C8C8C"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.58594 9.99837V12.4799L10.6198 8.20703L7.58594 9.99837Z"
            fill="#343434"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_28056_305639"
          x="-5.19194"
          y="2.07255"
          width="25.565"
          height="29.3813"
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
          <feOffset dy="9.22348" />
          <feGaussianBlur stdDeviation="4.87527" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_28056_305639"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_28056_305639"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_28056_305639">
          <rect width="15" height="15" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};
