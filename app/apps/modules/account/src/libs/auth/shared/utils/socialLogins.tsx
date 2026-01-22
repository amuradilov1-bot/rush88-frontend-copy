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

export const socialLogins: SocialLogin[] = [
  {
    label: 'Google',
    badge: (
      <Badge
        avif={GoogleLogo}
        fallback={GoogleLogoFallback}
        alt="Google"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Discord',
    badge: (
      <Badge
        avif={DiscordLogo}
        fallback={DiscordLogoFallback}
        alt="Discord"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Telegram',
    badge: (
      <Badge
        avif={TelegramLogo}
        fallback={TelegramLogoFallback}
        alt="Telegram"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Twitch',
    badge: (
      <Badge
        avif={TwitchLogo}
        fallback={TwitchLogoFallback}
        alt="Twitch"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Steam',
    badge: (
      <Badge
        avif={SteamLogo}
        fallback={SteamLogoFallback}
        alt="Steam"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Apple',
    badge: (
      <Badge
        avif={AppleLogo}
        fallback={AppleLogoFallback}
        alt="Apple"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Snap',
    badge: (
      <Badge
        avif={SnapchatLogo}
        fallback={SnapchatLogoFallback}
        alt="Snapchat"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Instagram',
    badge: (
      <Badge
        avif={InstagramLogo}
        fallback={InstagramLogoFallback}
        alt="Instagram"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'X',
    badge: (
      <Badge
        avif={XLogo}
        fallback={XLogoFallback}
        alt="X"
        className={socialAccountClassName}
      />
    ),
  },
  {
    label: 'Facebook',
    badge: (
      <Badge
        avif={FacebookLogo}
        fallback={FacebookLogoFallback}
        alt="Facebook"
        className={socialAccountClassName}
      />
    ),
  },
];
