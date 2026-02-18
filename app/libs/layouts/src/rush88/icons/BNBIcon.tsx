export const BNBIcon = ({ ...props }: React.ComponentProps<'svg'>) => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_28056_305606)">
        <path
          d="M7.5 15C11.6421 15 15 11.6421 15 7.5C15 3.35786 11.6421 0 7.5 0C3.35786 0 0 3.35786 0 7.5C0 11.6421 3.35786 15 7.5 15Z"
          fill="#2A2C37"
        />
        <g filter="url(#filter0_d_28056_305606)">
          <path
            d="M4.69898 7.50161L3.54667 8.65348L2.39502 7.50161L3.54667 6.34973L4.69898 7.50161ZM7.49567 4.70438L9.46984 6.67893L10.6208 5.52964L7.49502 2.40063L4.36919 5.52964L5.52085 6.68152L7.49567 4.70438ZM11.444 6.34973L10.2924 7.50161L11.4434 8.65348L12.595 7.50161L11.444 6.34973ZM7.49567 10.2988L5.52149 8.32428L4.36919 9.47486L7.49502 12.6006L10.6208 9.47486L9.46919 8.32299L7.49567 10.2988ZM7.49567 8.65348L8.64732 7.50161L7.49567 6.34973L6.34401 7.50161L7.49567 8.65348Z"
            fill="#F7C528"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_28056_305606"
          x="-7.35551"
          y="1.87358"
          width="29.7013"
          height="29.701"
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
            result="effect1_dropShadow_28056_305606"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_28056_305606"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_28056_305606">
          <rect width="15" height="15" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};
