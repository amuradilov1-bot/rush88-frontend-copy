import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ReferralShare } from './ReferralShare';

describe('ReferralShare (client)', () => {
  const exampleCode = 'cb5436044fb61bb4';
  const exampleReferralLink = 'UQDawWes55kHDygu39fE_FdTU31l4';

  const setClipboardWriteText = (
    impl: (value: string) => Promise<void>,
  ): jest.Mock => {
    const writeText = jest.fn(impl);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    return writeText;
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders referral content and values', () => {
    render(<ReferralShare />);

    expect(screen.getByText('Your Referral')).toBeTruthy();
    expect(screen.getByText('Your Code')).toBeTruthy();
    expect(screen.getByText('Referral Link')).toBeTruthy();
    expect(screen.getByDisplayValue(exampleCode)).toBeTruthy();
    expect(screen.getByDisplayValue(exampleReferralLink)).toBeTruthy();
    expect(screen.getByText('Facebook')).toBeTruthy();
    expect(screen.getByText('Whatsapp')).toBeTruthy();
    expect(screen.getByText('Telegram')).toBeTruthy();
    expect(screen.getByText('Gmail')).toBeTruthy();
    expect(screen.getByText('Messenger')).toBeTruthy();
    expect(screen.getByText('X.com')).toBeTruthy();
  });

  it('copies referral code using clipboard API', async () => {
    const user = userEvent.setup();
    const writeText = setClipboardWriteText(() => Promise.resolve());
    render(<ReferralShare />);

    const copyButtons = screen.getAllByRole('button', { name: 'Copy' });
    await user.click(copyButtons[0]);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(exampleCode);
    });
  });

  it('copies referral link using clipboard API', async () => {
    const user = userEvent.setup();
    const writeText = setClipboardWriteText(() => Promise.resolve());
    render(<ReferralShare />);

    const copyButtons = screen.getAllByRole('button', { name: 'Copy' });
    await user.click(copyButtons[1]);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(exampleReferralLink);
    });
  });

  it('falls back to execCommand copy when clipboard API fails', async () => {
    const user = userEvent.setup();
    setClipboardWriteText(() => Promise.reject(new Error('Clipboard blocked')));

    const appendChildSpy = jest.spyOn(document.body, 'appendChild');
    const removeChildSpy = jest.spyOn(document.body, 'removeChild');
    const execCommandMock = jest.fn();
    Object.defineProperty(document, 'execCommand', {
      value: execCommandMock,
      configurable: true,
    });

    render(<ReferralShare />);

    const copyButtons = screen.getAllByRole('button', { name: 'Copy' });
    await user.click(copyButtons[0]);

    await waitFor(() => {
      expect(execCommandMock).toHaveBeenCalledWith('copy');
    });

    const textarea = appendChildSpy.mock.calls
      .map(([node]) => node)
      .find(
        (node): node is HTMLTextAreaElement =>
          node instanceof HTMLTextAreaElement,
      );

    expect(textarea).toBeTruthy();
    expect(textarea?.value).toBe(exampleCode);
    expect(removeChildSpy).toHaveBeenCalledWith(
      textarea as HTMLTextAreaElement,
    );
  });
});
