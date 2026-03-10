import { createAppI18n } from './createAppI18n';
import { createInstance } from 'i18next';

jest.mock('@casino/locales', () => ({ loadShellLocale: jest.fn() }));
jest.mock('./getTranslation', () => ({ getTranslation: jest.fn() }));
jest.mock('./TranslationsProvider', () => ({
  TranslationsProvider: jest.fn(),
}));

import { loadShellLocale } from '@casino/locales';
import { getTranslation as mockBaseGetTranslation } from './getTranslation';

const mockLoadShellLocale = loadShellLocale as jest.Mock;
const mockGetTranslation = mockBaseGetTranslation as jest.Mock;

describe('createAppI18n', () => {
  let loadLocale: jest.Mock;

  beforeEach(() => {
    loadLocale = jest.fn().mockResolvedValue({});
    mockLoadShellLocale.mockResolvedValue({});
    mockGetTranslation.mockResolvedValue({
      t: jest.fn(),
      i18n: {} as any,
      lng: 'en',
    });
  });

  afterEach(() => jest.clearAllMocks());

  const makeConfig = (overrides: Record<string, unknown> = {}) => ({
    supportedLngs: ['en'],
    loadLocale,
    sharedNamespaces: ['shell'],
    namespaces: ['common'],
    ...overrides,
  });

  describe('factory structure', () => {
    it('returns object with getTranslation, TranslationsProvider, initTranslations', () => {
      const result = createAppI18n(makeConfig());

      expect(typeof result.getTranslation).toBe('function');
      expect(typeof result.TranslationsProvider).toBe('function');
      expect(typeof result.initTranslations).toBe('function');
    });
  });

  describe('mergedLoadLocale routing', () => {
    it('calls loadShellLocale for shared namespaces', async () => {
      const { initTranslations } = createAppI18n(makeConfig());

      await initTranslations('en', ['shell']);

      expect(mockLoadShellLocale).toHaveBeenCalledWith('en');
      expect(loadLocale).not.toHaveBeenCalled();
    });

    it('returns additionalBundles[ns][lang] for bundle namespaces', async () => {
      const errorsBundle = {
        en: { required: 'Required' },
        nl: { required: 'Verplicht' },
      };
      const { initTranslations } = createAppI18n(
        makeConfig({
          supportedLngs: ['en', 'nl'],
          sharedNamespaces: [],
          additionalBundles: { errors: errorsBundle },
        }),
      );

      const { i18n } = await initTranslations('nl', ['errors']);

      expect(loadLocale).not.toHaveBeenCalled();
      expect(i18n.getResourceBundle('nl', 'errors')).toEqual(errorsBundle.nl);
    });

    it('falls back to additionalBundles[ns]["en"] when lang key missing', async () => {
      const errorsBundle = { en: { required: 'Required' } };
      const { initTranslations } = createAppI18n(
        makeConfig({
          supportedLngs: ['en', 'fr'],
          sharedNamespaces: [],
          additionalBundles: { errors: errorsBundle },
        }),
      );

      const { i18n } = await initTranslations('fr', ['errors']);

      expect(loadLocale).not.toHaveBeenCalled();
      expect(i18n.getResourceBundle('fr', 'errors')).toEqual(errorsBundle.en);
    });

    it('calls app loadLocale for app-specific namespaces', async () => {
      const appData = { greeting: 'Hello' };
      loadLocale.mockResolvedValue(appData);
      const { initTranslations } = createAppI18n(
        makeConfig({ sharedNamespaces: [] }),
      );

      await initTranslations('en', ['common']);

      expect(loadLocale).toHaveBeenCalledWith('en', 'common');
      expect(mockLoadShellLocale).not.toHaveBeenCalled();
    });
  });

  describe('initTranslations', () => {
    it('creates new i18n instance and returns { i18n, t, lng }', async () => {
      loadLocale.mockResolvedValue({ key: 'value' });
      const { initTranslations } = createAppI18n(
        makeConfig({ sharedNamespaces: [] }),
      );

      const result = await initTranslations('en', ['common']);

      expect(result).toHaveProperty('i18n');
      expect(result).toHaveProperty('t');
      expect(result.lng).toBe('en');
    });

    it('reuses provided i18n instance when passed as 3rd arg', async () => {
      loadLocale.mockResolvedValue({});
      const { initTranslations } = createAppI18n(
        makeConfig({ sharedNamespaces: [] }),
      );

      const externalInstance = createInstance();
      const { i18n } = await initTranslations(
        'en',
        ['common'],
        externalInstance,
      );

      expect(i18n).toBe(externalInstance);
    });

    it('uses allNamespaces when ns not provided', async () => {
      const errorsBundle = { en: {} };
      const { initTranslations } = createAppI18n(
        makeConfig({ additionalBundles: { errors: errorsBundle } }),
      );
      // allNamespaces = ['shell', 'common', 'errors']

      await initTranslations('en');

      expect(mockLoadShellLocale).toHaveBeenCalledWith('en');
      expect(loadLocale).toHaveBeenCalledWith('en', 'common');
      expect(loadLocale).not.toHaveBeenCalledWith('en', 'errors');
    });
  });

  describe('getTranslation', () => {
    it('delegates to baseGetTranslation with custom ns', async () => {
      const { getTranslation } = createAppI18n(makeConfig());

      await getTranslation(['auth']);

      expect(mockGetTranslation).toHaveBeenCalledWith(expect.any(Function), [
        'auth',
      ]);
    });

    it('uses allNamespaces when no ns provided', async () => {
      const { getTranslation } = createAppI18n(makeConfig());
      // allNamespaces = ['shell', 'common']

      await getTranslation();

      expect(mockGetTranslation).toHaveBeenCalledWith(expect.any(Function), [
        'shell',
        'common',
      ]);
    });
  });

  describe('TranslationsProvider', () => {
    beforeEach(() => {
      loadLocale.mockResolvedValue({ greeting: 'Hello' });
      mockLoadShellLocale.mockResolvedValue({ nav: 'Nav' });
    });

    it('calls BaseTranslationsProvider with locale, namespaces, resources', async () => {
      const { TranslationsProvider } = createAppI18n(makeConfig());

      const result = await TranslationsProvider({
        children: null,
        locale: 'en',
        namespaces: ['common'],
      });

      expect(result.props.locale).toBe('en');
      expect(result.props.namespaces).toEqual(['common']);
      expect(result.props.resources).toHaveProperty('en.common');
    });

    it('resources dict is populated from i18n instance bundles', async () => {
      const appData = { greeting: 'Hello' };
      loadLocale.mockResolvedValue(appData);
      const { TranslationsProvider } = createAppI18n(
        makeConfig({ sharedNamespaces: [] }),
      );

      const result = await TranslationsProvider({
        children: null,
        locale: 'en',
        namespaces: ['common'],
      });

      expect(result.props.resources).toEqual({ en: { common: appData } });
    });

    it('uses provided namespaces prop over allNamespaces default', async () => {
      const { TranslationsProvider } = createAppI18n(makeConfig());
      // allNamespaces = ['shell', 'common'], but we provide only ['common']

      const result = await TranslationsProvider({
        children: null,
        locale: 'en',
        namespaces: ['common'],
      });

      expect(result.props.namespaces).toEqual(['common']);
    });

    it('uses allNamespaces when namespaces prop not provided', async () => {
      const { TranslationsProvider } = createAppI18n(makeConfig());
      // allNamespaces = ['shell', 'common']

      const result = await TranslationsProvider({
        children: null,
        locale: 'en',
      });

      expect(result.props.namespaces).toEqual(['shell', 'common']);
    });
  });
});
