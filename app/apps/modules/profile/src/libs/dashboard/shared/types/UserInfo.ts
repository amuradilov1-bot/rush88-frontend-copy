// TODO: Replace mocked data with real when backend ready

import { UserRank } from './UserRank';

export type TUserInfo = {
  userId: string;
  userName: string;
  currentLevel: number;
  nextLevel: number;
  rank: UserRank | undefined;
  rankLevel: number;
  currentXP: number;
  requiredXP: number;
  total_bets: number;
  wagered: string;
  wins: string;
  cashbackRate: number;
  cashbackAmount: number;
  nextLevelCashbackRate: number;
  freeSpins: number;
  coins: number;
  codes: number;
  tournaments: number;
  jackpots: number;
  live_wire: number;
};
