// TODO: Replace mocked data with real when backend ready

import { UserRank, VipLevelBonus } from '@/libs/dashboard/shared';

export type VipLevel = {
  id: number;
  level: number;
  rank: UserRank;
  rankLevel: number;
  name: string;
  claimed: boolean;
  bonuses: VipLevelBonus[];
};
