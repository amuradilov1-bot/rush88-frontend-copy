import ProfileDashboardAvatar from '../components/ProfileDashboardAvatar';
import ProfileDashboardProgress from '../components/ProfileDashboardProgress';
import ProfileDashboardStatistic from '../components/ProfileDashboardStatistic';
import ProfileDashboardCashback from '../components/ProfileDashboardCashback';
import ProfileDashboardBonuses from '../components/ProfileDashboardBonuses';
import ProfileDashboardCompetitions from '../components/ProfileDashboardCompetitions';
import ProfileDashboardMostWageredGamesServer from './ProfileDashboardMostWageredGames.server';

const USER_INFO = {
  userId: 'SP000000001',
  userName: 'Mister Propper',
  currentLevel: 1,
  nextLevel: 2,
  currentXP: 321,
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

const DashboardServer = () => {
  return (
    <div className="bg-gradient-form-100 mt-5 px-4 py-3 md:rounded-lg md:py-10 lg:px-8">
      <div className="flex w-full">
        <ProfileDashboardAvatar userId={USER_INFO.userId} />
        <ProfileDashboardProgress
          userName={USER_INFO.userName}
          currentLevel={USER_INFO.currentLevel}
          nextLevel={USER_INFO.nextLevel}
          currentXP={USER_INFO.currentXP}
          requiredXP={USER_INFO.requiredXP}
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

      <ProfileDashboardMostWageredGamesServer />
    </div>
  );
};

export default DashboardServer;
