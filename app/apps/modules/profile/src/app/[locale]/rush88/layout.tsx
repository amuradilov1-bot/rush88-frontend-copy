import ProfileTabsServer from '@/libs/profileTabs/server/ProfileTabs.server';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* TODO: Use proper header */}
      <h1
        style={{
          color: 'white',
          fontSize: '18px',
          fontWeight: '600',
          marginBottom: '20px',
        }}
      >
        PROFILE
      </h1>
      <ProfileTabsServer fallbackTabId={'avatar'} />
      {children}
    </>
  );
}
