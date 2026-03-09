// TODO: Remove/replace with actual API response types once backend integration is added.
export const AvailableCardAction = {
  activate: 'activate',
  restricted: 'restricted',
  temporarilyDisabled: 'temporarily-disabled',
} as const;

export type AvailableCardAction =
  (typeof AvailableCardAction)[keyof typeof AvailableCardAction];
