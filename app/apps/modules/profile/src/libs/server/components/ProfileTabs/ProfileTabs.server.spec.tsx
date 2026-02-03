import React from 'react';
import { render, screen } from '@testing-library/react';

describe('ProfileTabsServer (server wrapper)', () => {
  it('calls getTranslation(["common"]) and passes defaultValue labels to ProfileTabs', async () => {
    const getTranslationMock = jest.fn(async () => ({
      t: (key: string, opts?: { defaultValue?: string }) =>
        opts && opts.defaultValue ? opts.defaultValue : key,
    }));

    let receivedProps: any = null;

    jest.resetModules();

    jest.doMock('../../../i18n/getTranslation', () => ({
      getTranslation: (...args: any[]) => getTranslationMock(...args),
    }));

    jest.doMock('../../../client/components/ProfileTabs/ProfileTabs', () => ({
      ProfileTabs: (props: any) => {
        receivedProps = props;
        return <div data-testid="profile-tabs-client-mock" />;
      },
    }));

    const { default: ProfileTabsServer } = await import('./ProfileTabs.server');

    const element = await ProfileTabsServer({} as any);
    render(element as any);

    expect(screen.getByTestId('profile-tabs-client-mock')).toBeTruthy();

    expect(getTranslationMock).toHaveBeenCalledWith(['common']);
    expect(receivedProps).toBeTruthy();
    expect(receivedProps.fallbackTabId).toBe('avatar');
    expect(receivedProps.labels).toBeTruthy();
    expect(receivedProps.labels.avatar).toBe('Avatar');
    expect(receivedProps.labels.referral).toBe('Refer-a-Friend');
  });

  it('respects fallbackTabId prop', async () => {
    const getTranslationMock = jest.fn(async () => ({
      t: (_key: string, opts?: { defaultValue?: string }) =>
        opts && opts.defaultValue ? opts.defaultValue : 'x',
    }));

    let receivedProps: any = null;

    jest.resetModules();

    jest.doMock('../../../i18n/getTranslation', () => ({
      getTranslation: (...args: any[]) => getTranslationMock(...args),
    }));

    jest.doMock('../../../client/components/ProfileTabs/ProfileTabs', () => ({
      ProfileTabs: (props: any) => {
        receivedProps = props;
        return <div data-testid="profile-tabs-client-mock" />;
      },
    }));

    const { default: ProfileTabsServer } = await import('./ProfileTabs.server');

    const element = await ProfileTabsServer({ fallbackTabId: 'wallet' } as any);
    render(element as any);

    expect(getTranslationMock).toHaveBeenCalledWith(['common']);
    expect(receivedProps.fallbackTabId).toBe('wallet');
  });
});
