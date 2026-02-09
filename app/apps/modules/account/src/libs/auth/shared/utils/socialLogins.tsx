import AppleLogo from '@/libs/images/socialAccounts/Apple.avif';
import AppleLogoFallback from '@/libs/images/socialAccounts/AppleFallback.png';
import DiscordLogo from '@/libs/images/socialAccounts/Discord.avif';
import DiscordLogoFallback from '@/libs/images/socialAccounts/DiscordFallback.png';
import FacebookLogo from '@/libs/images/socialAccounts/Facebook.avif';
import FacebookLogoFallback from '@/libs/images/socialAccounts/FacebookFallback.png';
import GoogleLogo from '@/libs/images/socialAccounts/Google.avif';
import GoogleLogoFallback from '@/libs/images/socialAccounts/GoogleFallback.png';
import InstagramLogo from '@/libs/images/socialAccounts/Instagram.avif';
import InstagramLogoFallback from '@/libs/images/socialAccounts/InstagramFallback.png';
import SnapchatLogo from '@/libs/images/socialAccounts/Snapchat.avif';
import SnapchatLogoFallback from '@/libs/images/socialAccounts/SnapchatFallback.png';
import SteamLogo from '@/libs/images/socialAccounts/Steam.avif';
import SteamLogoFallback from '@/libs/images/socialAccounts/SteamFallback.png';
import TelegramLogo from '@/libs/images/socialAccounts/Telegram.avif';
import TelegramLogoFallback from '@/libs/images/socialAccounts/TelegramFallback.png';
import TwitchLogo from '@/libs/images/socialAccounts/Twitch.avif';
import TwitchLogoFallback from '@/libs/images/socialAccounts/TwitchFallback.png';
import XLogo from '@/libs/images/socialAccounts/X.avif';
import XLogoFallback from '@/libs/images/socialAccounts/XFallback.png';
import { SocialLogin } from '../../client/components/AuthForm/types';
import { Badge } from '../../client/components/AuthForm/Badge';

const socialAccountClassName =
  'h-[27px] w-[27px] sm:h-[45px] sm:w-[45px] object-contain';

export type SocialLabels = {
  google: string;
  discord: string;
  telegram: string;
  twitch: string;
  steam: string;
  apple: string;
  snapchat: string;
  instagram: string;
  x: string;
  facebook: string;
};

export type SocialAriaLabels = {
  google: string;
  discord: string;
  telegram: string;
  twitch: string;
  steam: string;
  apple: string;
  snapchat: string;
  instagram: string;
  x: string;
  facebook: string;
};

export function createSocialLogins(
  labels: SocialLabels,
  ariaLabels: SocialAriaLabels,
): SocialLogin[] {
  return [
    {
      label: labels.google,
      ariaLabel: ariaLabels.google,
      badge: (
        <Badge
          avif={GoogleLogo}
          fallback={GoogleLogoFallback}
          alt={labels.google}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.discord,
      ariaLabel: ariaLabels.discord,
      badge: (
        <Badge
          avif={DiscordLogo}
          fallback={DiscordLogoFallback}
          alt={labels.discord}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.telegram,
      ariaLabel: ariaLabels.telegram,
      badge: (
        <Badge
          avif={TelegramLogo}
          fallback={TelegramLogoFallback}
          alt={labels.telegram}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.twitch,
      ariaLabel: ariaLabels.twitch,
      badge: (
        <Badge
          avif={TwitchLogo}
          fallback={TwitchLogoFallback}
          alt={labels.twitch}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.steam,
      ariaLabel: ariaLabels.steam,
      badge: (
        <Badge
          avif={SteamLogo}
          fallback={SteamLogoFallback}
          alt={labels.steam}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.apple,
      ariaLabel: ariaLabels.apple,
      badge: (
        <Badge
          avif={AppleLogo}
          fallback={AppleLogoFallback}
          alt={labels.apple}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.snapchat,
      ariaLabel: ariaLabels.snapchat,
      badge: (
        <Badge
          avif={SnapchatLogo}
          fallback={SnapchatLogoFallback}
          alt={labels.snapchat}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.instagram,
      ariaLabel: ariaLabels.instagram,
      badge: (
        <Badge
          avif={InstagramLogo}
          fallback={InstagramLogoFallback}
          alt={labels.instagram}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.x,
      ariaLabel: ariaLabels.x,
      badge: (
        <Badge
          avif={XLogo}
          fallback={XLogoFallback}
          alt={labels.x}
          className={socialAccountClassName}
        />
      ),
    },
    {
      label: labels.facebook,
      ariaLabel: ariaLabels.facebook,
      badge: (
        <Badge
          avif={FacebookLogo}
          fallback={FacebookLogoFallback}
          alt={labels.facebook}
          className={socialAccountClassName}
        />
      ),
    },
  ];
}
