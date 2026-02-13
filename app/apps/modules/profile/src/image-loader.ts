const ASSET_PREFIX = '/profile';

export default function profileImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  const normalizedSrc = src.startsWith(`${ASSET_PREFIX}/`)
    ? src.slice(ASSET_PREFIX.length)
    : src;

  return `${ASSET_PREFIX}/_next/image?url=${encodeURIComponent(normalizedSrc)}&w=${width}&q=${quality || 75}`;
}
