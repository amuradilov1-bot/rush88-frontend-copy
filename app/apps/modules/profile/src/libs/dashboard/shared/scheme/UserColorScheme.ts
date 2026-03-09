import { UserRank } from '../types';

type RankTheme = {
  progressBorderColor: string;
  progressSegmentBorderColor: string;
  progressBarGradient: string;
  userBorderColor: string;
};

export const defaultUserColorScheme: RankTheme = {
  progressBorderColor: 'border-neutral-700',
  progressSegmentBorderColor: 'border-neutral-700',
  progressBarGradient: '',
  userBorderColor: 'border-primary-1270',
};

export const UserColorScheme: Record<UserRank, RankTheme> = {
  [UserRank.SCAVENGER]: {
    progressBorderColor: 'border-primary-325',
    progressSegmentBorderColor: 'border-primary-317',
    progressBarGradient: 'bg-gradient-primary-115',
    userBorderColor: 'border-green-border',
  },
  [UserRank.WARRIOR]: {
    progressBorderColor: 'border-secondary-105',
    progressSegmentBorderColor: 'border-secondary-105',
    progressBarGradient: 'bg-gradient-secondary-85',
    userBorderColor: 'border-secondary-105',
  },
  [UserRank.TYRANT]: {
    progressBorderColor: 'border-purple-225',
    progressSegmentBorderColor: 'border-purple-225',
    progressBarGradient: 'bg-gradient-purple-150',
    userBorderColor: 'border-purple-235',
  },
  [UserRank.WARLORD]: {
    progressBorderColor: 'border-secondary-380',
    progressSegmentBorderColor: 'border-secondary-380',
    progressBarGradient: 'bg-gradient-orange-150',
    userBorderColor: 'border-secondary-185',
  },
  [UserRank.IMMORTAL]: {
    progressBorderColor: 'border-blue-200',
    progressSegmentBorderColor: 'border-blue-200',
    progressBarGradient: 'bg-gradient-blue-150',
    userBorderColor: 'border-blue-200',
  },
};

export const getRankTheme = (rank?: UserRank | null): RankTheme => {
  if (!rank || rank === undefined) return defaultUserColorScheme;
  return UserColorScheme[rank] ?? defaultUserColorScheme;
};
