'use server';

import { logout, createServerTokenProvider } from '@casino/api';
import { AUTH_ROUTES, withMinDuration } from '@casino/utils';
import { auth, signOut } from '@/auth';

export async function logoutAction() {
  const { provider } = createServerTokenProvider({ auth });

  try {
    await withMinDuration(() =>
      logout({ tokenProvider: provider, isServer: true }),
    );
  } catch (error) {
    // TODO: Add logging service here
  }

  await signOut({ redirectTo: AUTH_ROUTES.LOGIN });
}
