/**
 * TODO: Replace placeholder href values with real routes from backend/router config.
 * TODO: Replace placeholder social URLs with official brand URLs (from config/CMS).
 * TODO: Replace promo config (href, balances, assets) with backend/CMS config.
 */
import Image from 'next/image';
import Link from 'next/link';
import sidebarPromoIconSrc from './public/images/SidebarPromoIcon-laptop.png';
import sidebarPromoAltSrc from './public/images/SidebarPromoAlt.png';
import type { ReactNode } from 'react';

/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-ignore - wrong path import that does not exist in this package
// it relies on importing from the app package which has the correct path alias configured
// TODO: Think for better solution to fix this problem
import { getTranslation } from '@/libs/i18n';
import { SidebarPromo, SidebarPromoAlt, type MenuItem } from '@casino/ui';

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
} from './icons';

type ElementType = React.ElementType;

type SocialLinkProps<TComponent extends ElementType = typeof Link> = {
  as?: TComponent;
  className?: string;
  children: ReactNode;
} & Omit<
  React.ComponentPropsWithoutRef<TComponent>,
  'as' | 'className' | 'children'
>;

const SocialLink = <TComponent extends ElementType = typeof Link>({
  as,
  className,
  children,
  ...rest
}: SocialLinkProps<TComponent>) => {
  const Component = (as ?? Link) as ElementType;

  return (
    <Component className={className} {...rest}>
      {children}
    </Component>
  );
};

export const getRush88SidebarProps = async () => {
  const { t } = await getTranslation(['shell']);

  const menuItems: MenuItem[] = [
    {
      icon: <Casino />,
      label: t('sidebar.casino'),
      submenu: [
        { icon: <Heart />, label: t('sidebar.favorite'), href: '/' },
        { icon: <Fire />, label: t('sidebar.popular'), href: '/' },
        { icon: <Rocket />, label: t('sidebar.newReleases'), href: '/' },
        { icon: <LiveCasino />, label: t('sidebar.liveCasino'), href: '/' },
        {
          icon: <OriginalGames />,
          label: t('sidebar.originalGames'),
          href: '/',
        },
        { icon: <CrashGames />, label: t('sidebar.crashGames'), href: '/' },
        { icon: <Funky />, label: t('sidebar.funkyGames'), href: '/' },
        { icon: <AsiaGame />, label: t('sidebar.asiaGames'), href: '/' },
        { icon: <GameShows />, label: t('sidebar.gameShows'), href: '/' },
      ],
    },
    {
      icon: <Sports />,
      label: t('sidebar.sports'),
      submenuGroups: [
        {
          items: [
            { icon: <LiveGame />, label: t('sidebar.live'), href: '/' },
            { icon: <Football />, label: t('sidebar.football'), href: '/' },
            { icon: <Basketball />, label: t('sidebar.basketball'), href: '/' },
            { icon: <Tennis />, label: t('sidebar.tennis'), href: '/' },
            { icon: <CricketIcon />, label: t('sidebar.cricket'), href: '/' },
            { icon: <EsportsIcon />, label: t('sidebar.esports'), href: '/' },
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
                { icon: <Casino />, label: t('sidebar.cardGames'), href: '/' },
                { icon: <Casino />, label: t('sidebar.cardGames'), href: '/' },
              ],
            },
            {
              icon: <TournamentsIcon />,
              label: t('sidebar.tournaments'),
              href: '/',
            },
            {
              icon: <JackpotIcon />,
              label: t('sidebar.jackpot'),
              href: '/',
            },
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

  const bottomContent = (
    <>
      <SocialLink
        href="https://t.me/"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
        target="_blank"
        rel="noreferrer"
      >
        <TelegramIcon
          width={16}
          height={13}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </SocialLink>

      <SocialLink
        href="https://x.com/"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
        target="_blank"
        rel="noreferrer"
      >
        <XIcon
          width={17}
          height={18}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </SocialLink>

      <SocialLink
        href="https://instagram.com/"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
        target="_blank"
        rel="noreferrer"
      >
        <InstagramIcon
          width={18}
          height={18}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </SocialLink>

      <SocialLink
        href="https://tiktok.com/"
        className="bg-siderbar-dark group flex h-7.5 w-7.5 items-center justify-center md:h-9 md:w-9"
        target="_blank"
        rel="noreferrer"
      >
        <TikTokIcon
          width={16}
          height={18}
          color="#54CE23"
          className="group-hover:text-white"
        />
      </SocialLink>
    </>
  );

  const promoContent = (
    <>
      <SidebarPromo
        variant="responsive"
        href="/"
        balance={2000}
        label={t('sidebar.promo.rush')}
        labelNumber={t('sidebar.promo.eightyEight')}
        coinIcon={<Image alt="img" src={sidebarPromoIconSrc} fill />}
        coinIconsmall={<Image alt="img" src={sidebarPromoIconSrc} fill />}
      />

      <SidebarPromoAlt
        variant="responsive"
        href="/"
        balance={2000}
        label={t('sidebar.promo.lucky')}
        labelNumber={t('sidebar.promo.spin')}
        coinIcon={
          <Image alt="img" src={sidebarPromoAltSrc} width={90} height={70} />
        }
      />
    </>
  );

  return { menuItems, bottomContent, promoContent };
};
