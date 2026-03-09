import { WageredGame } from '../../shared';
import { getTranslation } from '@/libs/i18n/getTranslation';
import ProfileDashboardBlockTitle from '../../client/components/ProfileDashboardBlockTitle';
import ProfileMostWageredGames from '../../client/components/ProfileMostWageredGames';
import { StarIcon } from '@rush88/ui';

import GameIcon from 'public/images/game.png';

const MOST_WAGERED_GAMES = [
  {
    id: 1,
    name: 'Gods of Olympus',
    image: GameIcon.src,
  },
  {
    id: 2,
    name: 'Gods of Everest',
    image: GameIcon.src,
  },
  {
    id: 3,
    name: 'People of Olympus',
    image: GameIcon.src,
  },
  {
    id: 4,
    name: 'People of Everest',
    image: GameIcon.src,
  },
  {
    id: 5,
    name: 'Best game ever',
    image: GameIcon.src,
  },
  {
    id: 6,
    name: 'Just play!',
    image: GameIcon.src,
  },
] as WageredGame[];

// TODO: Replace MOST_WAGERED_GAMES with real data

const ProfileDashboardMostWageredGamesServer = async () => {
  const { t } = await getTranslation(['common']);

  return (
    <div className="mt-10 gap-2">
      <ProfileDashboardBlockTitle
        icon={<StarIcon />}
        text={t('profile.dashboard.wagered_games', {
          defaultValue: 'Most wagered games',
        })}
      />
      <ProfileMostWageredGames games={MOST_WAGERED_GAMES} />
    </div>
  );
};

export default ProfileDashboardMostWageredGamesServer;
