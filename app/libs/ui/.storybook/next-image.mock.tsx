import type { CSSProperties } from 'react';

type NextImageProps = {
  src: string | { src: string };
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  style?: CSSProperties;
  [key: string]: unknown;
};

export default function NextImage(props: NextImageProps) {
  const { src, alt, width, height, fill, style, ...rest } = props;

  return (
    <img
      src={typeof src === 'string' ? src : src?.src}
      alt={alt}
      style={{
        ...(fill
          ? { width: '100%', height: '100%', objectFit: 'contain' }
          : {}),
        ...style,
      }}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      {...rest}
    />
  );
}
