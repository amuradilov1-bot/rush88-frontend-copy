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
import { getUser, getUserVipLevels } from '../__mock__';

const DashboardServer = async () => {
  const [USER_INFO, VIP_LEVELS] = await Promise.all([
    getUser(),
    getUserVipLevels(),
  ]);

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
        currentXp={USER_INFO.currentXP}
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
