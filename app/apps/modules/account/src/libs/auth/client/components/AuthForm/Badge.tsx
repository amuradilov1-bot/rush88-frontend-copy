import Image, { type StaticImageData } from 'next/image';

import { RenderBadgeOptions } from './types';

type BadgeProps = {
  avif?: StaticImageData | string;
  fallback: StaticImageData | string;
  alt: string;
} & RenderBadgeOptions;

export const Badge = ({
  avif,
  fallback,
  alt,
  width = 45,
  height = 45,
  className,
}: BadgeProps) => (
  <picture>
    {avif ? (
      <source
        srcSet={typeof avif === 'string' ? avif : avif.src}
        type="image/avif"
      />
    ) : null}
    <Image
      src={fallback}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  </picture>
);
