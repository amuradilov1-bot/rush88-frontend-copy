// TODO: Replace mocked data with real data when backend ready

import ProfileDashboardAvatar from '../../client/components/ProfileDashboardAvatar';
import ProfileDashboardProgress from '../../client/components/ProfileDashboardProgress';
import ProfileDashboardStatistic from '../../client/components/ProfileDashboardStatistic';
import ProfileDashboardCashback from '../../client/components/ProfileDashboardCashback';
import ProfileDashboardBonuses from '../../client/components/ProfileDashboardBonuses';
import ProfileDashboardCompetitions from '../../client/components/ProfileDashboardCompetitions';
import ProfileDashboardMostWageredGamesServer from './ProfileDashboardMostWageredGames.server';
import ProfileDashboardTransactionsServer from './ProfileDashboardTransactions.server';
import ProfileDashboardVipCarousel from '@/libs/dashboard/client/components/ProfileDashboardVipCarousel';

import RouletteIcon from 'public/images/roulette.avif';
import PrizeIcon from 'public/images/box.avif';
import SlotsIcon from 'public/images/slots.avif';

import RouletteIconFallback from 'public/images/roulette.png';
import PrizeIconFallback from 'public/images/box.png';
import SlotsIconFallback from 'public/images/slots.png';

import { TUserInfo, UserRank, VipLevel } from '@/libs/dashboard/shared';

const USER_INFO = {
  userId: 'SP000000001',
  userName: 'Mister Propper',
  currentLevel: 2,
  nextLevel: 3,
  rank: 'scavenger',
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
} as TUserInfo;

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

const DashboardServer = () => {
  return (
    <div className="bg-gradient-form-100 mt-5 max-w-7xl overflow-hidden px-4 py-3 md:rounded-lg md:py-10 lg:px-11">
      <div className="flex w-full">
        <ProfileDashboardAvatar
          userId={USER_INFO.userId}
          userRank={USER_INFO.rank}
        />
        <ProfileDashboardProgress
          userName={USER_INFO.userName}
          currentLevel={USER_INFO.currentLevel}
          nextLevel={USER_INFO.nextLevel}
          currentXP={USER_INFO.currentXP}
          requiredXP={USER_INFO.requiredXP}
          userRank={USER_INFO.rank}
        />
      </div>

      <ProfileDashboardStatistic
        bets={USER_INFO.total_bets}
        wagered={USER_INFO.wagered}
        wins={USER_INFO.wins}
      />
      <ProfileDashboardCashback
        currentCashbackRate={USER_INFO.cashbackRate}
        nextLevel={USER_INFO.nextLevel}
        cashbackAmount={USER_INFO.cashbackAmount}
        nextLevelCashbackRate={USER_INFO.nextLevelCashbackRate}
      />
      <ProfileDashboardBonuses
        freeSpins={USER_INFO.freeSpins}
        coins={USER_INFO.coins}
        codes={USER_INFO.codes}
      />
      <ProfileDashboardCompetitions
        tournaments={USER_INFO.tournaments}
        jackpots={USER_INFO.jackpots}
        live={USER_INFO.live_wire}
      />

      <ProfileDashboardVipCarousel
        items={VIP_LEVELS}
        userLevel={USER_INFO.currentLevel}
        requiredXP={USER_INFO.requiredXP}
        currentXP={USER_INFO.currentXP}
      />

      <ProfileDashboardMostWageredGamesServer />

      <ProfileDashboardTransactionsServer />
    </div>
  );
};

export default DashboardServer;
