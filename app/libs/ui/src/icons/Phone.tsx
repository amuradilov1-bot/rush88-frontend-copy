export const Phone = ({ ...props }: React.ComponentProps<'svg'>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <g filter="url(#filter0_i_22956_188689)">
        <path
          d="M0 1.5L6.75 0L10.5 6.75L6.57187 9.89062C8.26406 13.0969 10.8984 15.7312 14.1094 17.4281L17.25 13.5L24 17.25L22.5 24H21C9.40313 24 0 14.5969 0 3V1.5Z"
          fill="currentColor"
        />
      </g>
      <path
        d="M9.85645 6.62305L6.25977 9.5L5.93652 9.75879L6.12988 10.124C7.86911 13.4194 10.5763 16.1264 13.876 17.8701L14.2412 18.0635L14.5 17.7402L17.376 14.1426L23.4307 17.5059L22.0986 23.5H21C9.67927 23.5 0.5 14.3207 0.5 3V1.90039L6.49316 0.568359L9.85645 6.62305Z"
        stroke="currentColor"
      />
      <defs>
        <filter
          id="filter0_i_22956_188689"
          x="0"
          y="0"
          width="28"
          height="28"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology
            radius="4"
            operator="erode"
            in="SourceAlpha"
            result="effect1_innerShadow_22956_188689"
          />
          <feOffset dx="4" dy="4" />
          <feGaussianBlur stdDeviation="8.5" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.329412 0 0 0 0 0.807843 0 0 0 0 0.137255 0 0 0 1 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_22956_188689"
          />
        </filter>
      </defs>
    </svg>
  );
};
