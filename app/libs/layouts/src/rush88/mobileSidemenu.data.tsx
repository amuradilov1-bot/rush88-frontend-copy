'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import type { MobileSidemenuLabels } from '@rush88/ui';

import {
  AffilateIcon,
  AsiaGame,
  Basketball,
  BonusStoreIcon,
  Casino,
  CrashGames,
  CricketIcon,
  EsportsIcon,
  Fire,
  Football,
  Funky,
  GameShows,
  Heart,
  InstagramIcon,
  JackpotIcon,
  LiveCasino,
  LiveGame,
  LiveWireIcon,
  LotteryIcon,
  MarblesIcon,
  OriginalGames,
  PlayersChatIcon,
  PromoCageIcon,
  PromotionsIcon,
  ReferIcon,
  Rocket,
  RushRewardsIcon,
  Sports,
  SupportChatIcon,
  TelegramIcon,
  TelegramMenuIcon,
  Tennis,
  TikTokIcon,
  TournamentsIcon,
  VIPLevels,
  XIcon,
} from '@rush88/ui';

/**
 * TODO: Replace placeholder routes & URLs with backend/router config.
 * TODO: Replace promo/menu configs with backend/CMS once available.
 */

export const useMobileSidemenuData = () => {
  const { t } = useTranslation('common');

  const mobileSidemenuMenuItems = [
    {
      icon: <Casino />,
      label: t('sidebar.casino'),
      submenu: [
        {
          icon: <Heart />,
          label: t('sidebar.favorite'),
          href: '/casino/slots',
        },
        {
          icon: <Fire />,
          label: t('sidebar.popular'),
          href: '/casino/table-games',
        },
        {
          icon: <Rocket />,
          label: t('sidebar.newReleases'),
          href: '/casino/table-games/blackjack',
        },
        {
          icon: <LiveCasino />,
          label: t('sidebar.liveCasino'),
          href: '/casino/table-games/roulette',
        },
        {
          icon: <OriginalGames />,
          label: t('sidebar.originalGames'),
          href: '/casino/table-games/roulette/european',
        },
        {
          icon: <CrashGames />,
          label: t('sidebar.crashGames'),
          href: '/casino/table-games/roulette/american',
        },
        {
          icon: <Funky />,
          label: t('sidebar.funkyGames'),
          href: '/casino/live',
        },
        {
          icon: <AsiaGame />,
          label: t('sidebar.asiaGames'),
          href: '/casino/live',
        },
        {
          icon: <GameShows />,
          label: t('sidebar.gameShows'),
          href: '/casino/live',
        },
      ],
    },
    {
      icon: <Sports />,
      label: t('sidebar.sports'),
      submenuGroups: [
        {
          items: [
            {
              icon: <LiveGame />,
              label: t('sidebar.live'),
              href: '/sports/football',
            },
            {
              icon: <Football />,
              label: t('sidebar.football'),
              href: '/sports/basketball',
            },
            {
              icon: <Basketball />,
              label: t('sidebar.basketball'),
              href: '/sports/tennis',
            },
            {
              icon: <Tennis />,
              label: t('sidebar.tennis'),
              href: '/sports/tennis',
            },
            {
              icon: <CricketIcon />,
              label: t('sidebar.cricket'),
              href: '/sports/tennis',
            },
            {
              icon: <EsportsIcon />,
              label: t('sidebar.esports'),
              href: '/sports/tennis',
            },
          ],
        },
        {
          items: [
            { icon: <MarblesIcon />, label: t('sidebar.marbles'), href: '/' },
            { icon: <LotteryIcon />, label: t('sidebar.lottery'), href: '/' },
            { icon: <VIPLevels />, label: t('sidebar.vipLevels'), href: '/' },
            { icon: <LiveWireIcon />, label: t('sidebar.liveWire'), href: '/' },
            {
              icon: <PromotionsIcon />,
              label: t('sidebar.promotions'),
              href: '/',
              submenu: [
                {
                  icon: <Casino />,
                  label: t('sidebar.cardGames'),
                  href: '/gaming/casino/cards',
                },
                {
                  icon: <Casino />,
                  label: t('sidebar.cardGames'),
                  href: '/gaming/casino/cards',
                },
              ],
            },
            {
              icon: <TournamentsIcon />,
              label: t('sidebar.tournaments'),
              href: '/',
            },
            { icon: <JackpotIcon />, label: t('sidebar.jackpot'), href: '/' },
            {
              icon: <PromoCageIcon />,
              label: t('sidebar.promoCage'),
              href: '/',
            },
            {
              icon: <RushRewardsIcon />,
              label: t('sidebar.rushRewards'),
              href: '/',
            },
            {
              icon: <BonusStoreIcon />,
              label: t('sidebar.bonusStore'),
              href: '/',
            },
          ],
        },
        {
          items: [
            {
              icon: <PlayersChatIcon />,
              label: t('sidebar.playersChat'),
              href: '/',
            },
            {
              icon: <ReferIcon />,
              label: t('sidebar.referAFriend'),
              href: '/',
            },
            {
              icon: <AffilateIcon />,
              label: t('sidebar.affiliateProgram'),
              href: '/',
            },
            {
              icon: <SupportChatIcon />,
              label: t('sidebar.supportChat'),
              href: '/',
            },
            {
              icon: <TelegramMenuIcon />,
              label: t('sidebar.telegramSupportChat'),
              href: '/',
            },
          ],
        },
      ],
    },
  ];

  const mobileSidemenuLabels: MobileSidemenuLabels = {
    login: t('account.login'),
    logout: t('mobileSidemenu.logout'),
    joinNow: t('mobileSidemenu.joinNow'),
    makeDeposit: t('mobileSidemenu.makeDeposit'),
    playersChat: t('sidebar.playersChat'),
  };

  const mobileSidemenuBottomContent = (
    <div className="flex w-auto items-center justify-center gap-3">
      <Link
        href="https://t.me/"
        target="_blank"
        rel="noreferrer"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
      >
        <TelegramIcon
          width={16}
          height={13}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </Link>

      <Link
        href="https://x.com/"
        target="_blank"
        rel="noreferrer"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
      >
        <XIcon
          width={17}
          height={18}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </Link>

      <Link
        href="https://instagram.com/"
        target="_blank"
        rel="noreferrer"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
      >
        <InstagramIcon
          width={18}
          height={18}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </Link>

      <Link
        href="https://tiktok.com/"
        target="_blank"
        rel="noreferrer"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
      >
        <TikTokIcon
          width={16}
          height={18}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </Link>
    </div>
  );

  return {
    mobileSidemenuMenuItems,
    mobileSidemenuLabels,
    mobileSidemenuBottomContent,
  };
};
