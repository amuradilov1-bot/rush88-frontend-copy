import '@testing-library/jest-dom';

jest.mock('../../auth', () => ({
  auth: jest.fn().mockResolvedValue(null),
}));

jest.mock('./LanguageSwitcherClient', () => ({
  __esModule: true,
  default: ({ locale }: { locale: string }) => (
    <div data-testid="lang-switcher">{locale}</div>
  ),
}));

import { render, screen } from '@testing-library/react';
import Page from './page';

describe('Page [locale]', () => {
  it('renders with locale from params (en)', async () => {
    const jsx = await Page({ params: Promise.resolve({ locale: 'en' }) });
    render(jsx);

    expect(screen.getByTestId('lang-switcher')).toHaveTextContent('en');
  });

  it('passes locale prop to LanguageSwitcherClient', async () => {
    const testLocale = 'fr';
    const jsx = await Page({ params: Promise.resolve({ locale: testLocale }) });
    render(jsx);

    const switcher = screen.getByTestId('lang-switcher');
    expect(switcher).toBeInTheDocument();
    expect(switcher).toHaveTextContent(testLocale);
  });
});
