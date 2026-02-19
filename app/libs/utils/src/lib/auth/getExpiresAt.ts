const MILLISECONDS_IN_SECOND = 1000;

type GetExpiresAtOptions = {
  multiplierMs?: number;
};

export function getExpiresAt(
  value: number,
  options?: GetExpiresAtOptions,
): number {
  const multiplierMs = options?.multiplierMs ?? MILLISECONDS_IN_SECOND;

  return Date.now() + value * multiplierMs;
}
