'use server';

import { logout, createServerTokenProvider } from '@rush88/api';
import { AUTH_ROUTES } from '@rush88/utils';
import { auth, signOut } from '@/auth';

export async function logoutAction() {
  const { provider } = createServerTokenProvider({ auth });

  try {
    await logout({ tokenProvider: provider, isServer: true });
  } catch (error) {
    // TODO: Add logging service here
  }

  await signOut({ redirectTo: AUTH_ROUTES.LOGIN });
}
