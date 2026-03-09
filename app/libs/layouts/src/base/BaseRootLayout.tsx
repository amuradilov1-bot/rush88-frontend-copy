import type { Session } from 'next-auth';
import { QueryProvider } from '@rush88/api';
import { SessionProvider } from 'next-auth/react';

export const BaseRootLayout = ({
  children,
  session,
}: {
  children: React.ReactNode;
  session?: Session | null;
}) => {
  return (
    <>
      <head>
        {/* TODO Add env check instead of true */}
        {process.env.NODE_ENV === 'development' && (
          /* eslint-disable-next-line */
          <script
            crossOrigin="anonymous"
            src="//unpkg.com/react-scan/dist/auto.global.js"
          />
        )}
      </head>
      <SessionProvider basePath="/account/api/auth" session={session}>
        <QueryProvider>{children}</QueryProvider>
      </SessionProvider>
    </>
  );
};
