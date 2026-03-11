import { UserInfo, UserRank, VipLevel } from '../shared';
import RouletteIcon from 'public/images/roulette.avif';
import PrizeIcon from 'public/images/box.avif';
import SlotsIcon from 'public/images/slots.avif';

import RouletteIconFallback from 'public/images/roulette.png';
import PrizeIconFallback from 'public/images/box.png';
import SlotsIconFallback from 'public/images/slots.png';

const USER_INFO: UserInfo = {
  userId: 'SP000000001',
  userName: 'Mister Propper',
  currentLevel: 2,
  nextLevel: 3,
  rank: UserRank.SCAVENGER,
  rankLevel: 2,
  currentXP: 885,
  requiredXP: 999,
  total_bets: 77,
  wagered: '$770',
  wins: '$450',
  cashbackRate: 2,
  cashbackAmount: 123,
  nextLevelCashbackRate: 3,
  freeSpins: 40,
  coins: 200,
  codes: 24,
  tournaments: 8,
  jackpots: 2,
  live_wire: 12,
};

const VIP_LEVELS: VipLevel[] = [
  {
    id: 1,
    level: 1,
    rank: UserRank.SCAVENGER,
    rankLevel: 1,
    name: 'Level 1',
    claimed: true,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
    ],
  },
  {
    id: 2,
    level: 2,
    rank: UserRank.SCAVENGER,
    rankLevel: 2,
    name: 'Level 2',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
    ],
  },
  {
    id: 3,
    level: 3,
    rank: UserRank.SCAVENGER,
    rankLevel: 3,
    name: 'Level 3',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 4,
    level: 4,
    rank: UserRank.WARRIOR,
    rankLevel: 1,
    name: 'Level 4',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 42,
    level: 4.1,
    rank: UserRank.WARRIOR,
    rankLevel: 2,
    name: 'Level 4.1',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 5,
    level: 5,
    rank: UserRank.TYRANT,
    rankLevel: 1,
    name: 'Level 5',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 51,
    level: 5,
    rank: UserRank.TYRANT,
    rankLevel: 2,
    name: 'Level 5',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 6,
    level: 6,
    rank: UserRank.WARLORD,
    rankLevel: 1,
    name: 'Level 6',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 7,
    level: 7,
    rank: UserRank.WARLORD,
    rankLevel: 2,
    name: 'Level 7',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 8,
    level: 8,
    rank: UserRank.IMMORTAL,
    rankLevel: 1,
    name: 'Level 8',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
  {
    id: 81,
    level: 9,
    rank: UserRank.IMMORTAL,
    rankLevel: 2,
    name: 'Level 8',
    claimed: false,
    bonuses: [
      {
        id: 1,
        name: 'Free spins',
        image: RouletteIcon.src,
        imageFallback: RouletteIconFallback.src,
      },
      {
        id: 2,
        name: 'Mystery prize',
        image: PrizeIcon.src,
        imageFallback: PrizeIconFallback.src,
      },
      {
        id: 3,
        name: 'Some prize',
        image: SlotsIcon.src,
        imageFallback: SlotsIconFallback.src,
      },
    ],
  },
];

// TODO: Mock server-side fetch of profile. Replace with real API call when backend is ready.

export const getUser = async (): Promise<UserInfo> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return { ...USER_INFO };
};

export const getUserVipLevels = async (): Promise<VipLevel[]> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return [...VIP_LEVELS];
};
