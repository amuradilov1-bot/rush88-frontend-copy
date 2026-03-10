type FeatureFlagRecord = Record<string, boolean>;

type UnleashFeature = {
  name?: string;
  enabled?: boolean;
  active?: boolean;
};

type UnleashResponse = {
  features?: UnleashFeature[];
  flags?: FeatureFlagRecord;
} & FeatureFlagRecord;

type FeatureFlagOptions = {
  defaultValue?: boolean;
  cacheTtlMs?: number;
};

const DEFAULT_CACHE_TTL_MS = 30_000;
const FLAG_CACHE = new Map<string, { value: boolean; expiresAt: number }>();
const IN_FLIGHT = new Map<string, Promise<boolean>>();

const FEATURE_FLAGS_URL = process.env.NEXT_PUBLIC_GITLAB_FEATURE_FLAGS_URL;
const FEATURE_FLAGS_TOKEN = process.env.NEXT_PUBLIC_GITLAB_FEATURE_FLAGS_TOKEN;

const resolveFlagValue = (
  flagKey: string,
  data: UnleashResponse,
): boolean | undefined => {
  if (typeof data?.[flagKey] === 'boolean') return data[flagKey];
  if (data?.flags && typeof data.flags[flagKey] === 'boolean')
    return data.flags[flagKey];

  if (Array.isArray(data?.features)) {
    const match = data.features.find(feature => feature?.name === flagKey);
    if (typeof match?.enabled === 'boolean') return match.enabled;
    if (typeof match?.active === 'boolean') return match.active;
  }

  return undefined;
};

const fetchFeatureFlag = async (
  flagKey: string,
  options?: FeatureFlagOptions,
): Promise<boolean> => {
  if (!FEATURE_FLAGS_URL) return options?.defaultValue ?? false;

  const response = await fetch(FEATURE_FLAGS_URL, {
    headers: FEATURE_FLAGS_TOKEN
      ? { Authorization: `Bearer ${FEATURE_FLAGS_TOKEN}` }
      : undefined,
    cache: 'no-store',
  });

  if (!response.ok) return options?.defaultValue ?? false;

  const data = (await response.json()) as UnleashResponse;
  const resolved = resolveFlagValue(flagKey, data);

  return resolved ?? options?.defaultValue ?? false;
};

export const isFeatureEnabled = async (
  flagKey: string,
  options?: FeatureFlagOptions,
): Promise<boolean> => {
  const cacheTtlMs = options?.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS;
  const cached = FLAG_CACHE.get(flagKey);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const pending = IN_FLIGHT.get(flagKey);
  if (pending) return pending;

  const request = fetchFeatureFlag(flagKey, options)
    .then(value => {
      FLAG_CACHE.set(flagKey, {
        value,
        expiresAt: Date.now() + cacheTtlMs,
      });
      return value;
    })
    .finally(() => {
      IN_FLIGHT.delete(flagKey);
    });

  IN_FLIGHT.set(flagKey, request);
  return request;
};
