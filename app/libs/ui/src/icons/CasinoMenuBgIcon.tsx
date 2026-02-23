import React from 'react';

type Props = React.ComponentProps<'svg'> & {
  show?: boolean;
};

export const CasinoMenuBgIcon = ({ show = true, ...props }: Props) => {
  if (!show) return null;

  return (
    <svg {...props} viewBox="0 0 236 49" fill="none" aria-hidden="true">
      <rect y="5" width="236" height="44" rx="8" fill="#0C4125" />
      <rect width="236" height="44" rx="8" fill="url(#paint0_linear)" />
      <path
        d="M9.20976 0L19.5707 0L27.6293 0L12.6634 1C10.7447 1 6.21659 1.6 3.45366 4C0.690732 6.4 0 13 0 16L0 7C0 1.4 6.13984 0 9.20976 0Z"
        fill="#7AFC4E"
      />
      <path
        d="M226.79 0L216.429 0L208.371 0L223.337 1C225.255 1 229.783 1.6 232.546 4C235.309 6.4 236 13 236 16V7C236 1.4 229.86 0 226.79 0Z"
        fill="#7AFC4E"
      />
      <path
        d="M94.5514 43.4233C93.4102 43.8847 90.9059 44 89.7964 44H111.67C107.866 44 105.964 43.1349 102.159 42.2698C98.3555 41.4047 95.9779 42.8465 94.5514 43.4233Z"
        fill="#0C4125"
      />
      <path
        d="M181.318 1.5C179.936 0.7 175.753 0.166667 173.835 0L199.162 0C196.859 0 192.254 1.5 189.952 2.5C187.649 3.5 183.044 2.5 181.318 1.5Z"
        fill="#0C4125"
      />
      <path
        d="M206.067 37.2801L211.823 44.0001H217.579L211.247 38.1667L212.462 32.8L209.265 30L210.384 32.8L206.067 37.2801Z"
        fill="#0C4125"
      />
      <path d="M208.625 44L210.543 42L212.462 44H208.625Z" fill="#0C4125" />
      <defs>
        <linearGradient
          id="paint0_linear"
          x1="118"
          y1="44"
          x2="118"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#07693B" />
          <stop offset="1" stopColor="#4DB81C" />
        </linearGradient>
      </defs>
    </svg>
  );
};
