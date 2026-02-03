import AppleLogo from '../../../images/socialAccounts/Apple.avif';
import AppleLogoFallback from '../../../images/socialAccounts/AppleFallback.png';
import DiscordLogo from '../../../images/socialAccounts/Discord.avif';
import DiscordLogoFallback from '../../../images/socialAccounts/DiscordFallback.png';
import FacebookLogo from '../../../images/socialAccounts/Facebook.avif';
import FacebookLogoFallback from '../../../images/socialAccounts/FacebookFallback.png';
import GoogleLogo from '../../../images/socialAccounts/Google.avif';
import GoogleLogoFallback from '../../../images/socialAccounts/GoogleFallback.png';
import InstagramLogo from '../../../images/socialAccounts/Instagram.avif';
import InstagramLogoFallback from '../../../images/socialAccounts/InstagramFallback.png';
import SnapchatLogo from '../../../images/socialAccounts/Snapchat.avif';
import SnapchatLogoFallback from '../../../images/socialAccounts/SnapchatFallback.png';
import SteamLogo from '../../../images/socialAccounts/Steam.avif';
import SteamLogoFallback from '../../../images/socialAccounts/SteamFallback.png';
import TelegramLogo from '../../../images/socialAccounts/Telegram.avif';
import TelegramLogoFallback from '../../../images/socialAccounts/TelegramFallback.png';
import TwitchLogo from '../../../images/socialAccounts/Twitch.avif';
import TwitchLogoFallback from '../../../images/socialAccounts/TwitchFallback.png';
import XLogo from '../../../images/socialAccounts/X.avif';
import XLogoFallback from '../../../images/socialAccounts/XFallback.png';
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
