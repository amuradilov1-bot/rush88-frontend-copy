import type { CookiesOptions } from '@auth/core/types';
import { getDomainWithoutSubdomain } from '@casino/utils';

/**
 * Create cookie configuration for NextAuth that enables session sharing
 * across subdomains (e.g., account.rush88.com and rush88.com).
 */
export const createCookieConfig = (
  hostname: string,
): Partial<CookiesOptions> => {
  // MULTI-ZONE AUTH: Extract root domain (e.g., '.rush88.com') for cross-subdomain sharing.
  // Cookie set on '.rush88.com' is readable by account.rush88.com AND rush88.com.
  const domain = getDomainWithoutSubdomain(hostname);

  // DEV: localhost uses non-secure cookies (no HTTPS) | PROD: requires Secure flag
  const isSecure =
    process.env.NODE_ENV !== 'development' && !hostname.includes('localhost');
  // SECURITY: __Secure- prefix guarantees cookie was set over HTTPS (browser-enforced).
  const prefix = isSecure ? '__Secure-' : '';

  const baseOptions = {
    // SECURITY: httpOnly=true prevents XSS attacks from reading session via JavaScript.
    httpOnly: true,
    // SECURITY: sameSite='lax' prevents CSRF on state-changing requests.
    // 'lax' allows GET navigations (links) but blocks cross-origin POST.
    sameSite: 'lax' as const,
    path: '/',
    secure: isSecure,
    // MULTI-ZONE AUTH: domain enables cross-subdomain sharing.
    // undefined for localhost = browser uses exact hostname (default behavior).
    domain,
  };

  return {
    sessionToken: {
      name: `${prefix}authjs.session-token`,
      options: baseOptions,
    },
    callbackUrl: {
      name: `${prefix}authjs.callback-url`,
      options: baseOptions,
    },
    csrfToken: {
      name: `${prefix}authjs.csrf-token`,
      // SECURITY: httpOnly=false required - NextAuth JS client needs to read CSRF token
      // to include in form submissions. CSRF token is not sensitive (just prevents attacks).
      options: { ...baseOptions, httpOnly: false },
    },
  };
};
