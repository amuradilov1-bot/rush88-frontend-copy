import { getTranslation } from './getTranslation';
import { headerName } from './settings';

jest.mock('next/headers', () => ({ headers: jest.fn() }));
jest.mock('./i18n');

import { headers } from 'next/headers';
import initTranslations from './i18n';

describe('getTranslation', () => {
  let mockHeadersList: { get: jest.Mock };
  let mockI18n: { getFixedT: jest.Mock; resolvedLanguage?: string };
  let mockT: jest.Mock;
  let mockLoadLocale: jest.Mock;

  beforeEach(() => {
    mockT = jest.fn();
    mockI18n = {
      getFixedT: jest.fn().mockReturnValue(mockT),
      resolvedLanguage: 'en',
    };
    mockHeadersList = { get: jest.fn() };
    mockLoadLocale = jest.fn();

    (headers as jest.Mock).mockResolvedValue(mockHeadersList);
    (initTranslations as jest.Mock).mockResolvedValue({
      i18n: mockI18n,
      t: mockT,
      lng: 'en',
    });
  });

  afterEach(() => jest.clearAllMocks());

  it('reads locale from x-next-i18n-router-locale header', async () => {
    mockHeadersList.get.mockReturnValue('nl');

    await getTranslation(mockLoadLocale);

    expect(mockHeadersList.get).toHaveBeenCalledWith(headerName);
    expect(initTranslations).toHaveBeenCalledWith(
      'nl',
      ['common'],
      undefined,
      mockLoadLocale,
    );
  });

  it('falls back to "en" when header returns null', async () => {
    mockHeadersList.get.mockReturnValue(null);

    await getTranslation(mockLoadLocale);

    expect(initTranslations).toHaveBeenCalledWith(
      'en',
      ['common'],
      undefined,
      mockLoadLocale,
    );
  });

  it('passes ns to initTranslations', async () => {
    mockHeadersList.get.mockReturnValue('fr');

    await getTranslation(mockLoadLocale, ['common', 'auth']);

    expect(initTranslations).toHaveBeenCalledWith(
      'fr',
      ['common', 'auth'],
      undefined,
      mockLoadLocale,
    );
  });

  it('returns { t, i18n, lng } with correct values', async () => {
    mockHeadersList.get.mockReturnValue('nl');
    mockI18n.resolvedLanguage = 'nl';

    const result = await getTranslation(mockLoadLocale, ['common']);

    expect(result.t).toBe(mockT);
    expect(result.i18n).toBe(mockI18n);
    expect(result.lng).toBe('nl');
  });

  it('lng falls back to "en" when resolvedLanguage is undefined', async () => {
    mockHeadersList.get.mockReturnValue('nl');
    mockI18n.resolvedLanguage = undefined;

    const result = await getTranslation(mockLoadLocale);

    expect(result.lng).toBe('en');
  });
});
