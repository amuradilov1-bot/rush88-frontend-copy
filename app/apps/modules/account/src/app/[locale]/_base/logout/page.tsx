'use client';

import { useEffect, useRef } from 'react';
import { logoutAction } from '@/libs/auth/server';
import { AuthModal, AuthMode } from '@/libs';

// TODO: Convert this page to server side so that we can perform logout on server
// The problem: when converting this page to server side next-auth (the lib we use for authentication)
// has some issues with reading cookies so we need to use server action triggered from client
export default function LogoutPage() {
  const hasLoggedOut = useRef(false);

  useEffect(function performLogout() {
    if (hasLoggedOut.current) return;
    hasLoggedOut.current = true;
    logoutAction();
  }, []);

  return <AuthModal mode={AuthMode.logout} />;
}
