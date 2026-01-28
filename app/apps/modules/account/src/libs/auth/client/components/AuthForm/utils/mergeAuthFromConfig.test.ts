import { mergeAuthFormConfig } from './mergeAuthFromConfig';
import { defaultAuthFormConfig } from '../../../../shared/utils/defaultAuthConfig';

describe('mergeAuthFormConfig', () => {
  describe('deep merge logic', () => {
    describe('returns defaults when no overrides', () => {
      it('should return defaultAuthFormConfig when called with no arguments', () => {
        const result = mergeAuthFormConfig();

        expect(result).toEqual(defaultAuthFormConfig);
      });

      it('should return defaultAuthFormConfig when called with undefined', () => {
        const result = mergeAuthFormConfig(undefined);

        expect(result).toEqual(defaultAuthFormConfig);
      });

      it('should return defaultAuthFormConfig when called with empty object', () => {
        const result = mergeAuthFormConfig({});

        expect(result).toEqual(defaultAuthFormConfig);
      });
    });

    describe('merges top-level properties', () => {
      it('should override title when provided', () => {
        const result = mergeAuthFormConfig({ title: 'Custom Title' });

        expect(result.title).toBe('Custom Title');
      });

      it('should override brandLogo when provided', () => {
        const customLogo = 'custom-brand-logo';
        const result = mergeAuthFormConfig({ brandLogo: customLogo });

        expect(result.brandLogo).toBe(customLogo);
      });

      it('should preserve default values for non-overridden top-level properties', () => {
        const result = mergeAuthFormConfig({ title: 'Custom Title' });

        expect(result.brandLogo).toBe(defaultAuthFormConfig.brandLogo);
      });
    });

    describe('deep merges nested objects', () => {
      describe('texts', () => {
        it('should deep merge texts object', () => {
          const result = mergeAuthFormConfig({
            texts: { emailLabel: 'Custom Email' },
          });

          expect(result.texts?.emailLabel).toBe('Custom Email');
          expect(result.texts?.passwordLabel).toBe(
            defaultAuthFormConfig.texts?.passwordLabel,
          );
        });

        it('should preserve all default texts when overriding single property', () => {
          const result = mergeAuthFormConfig({
            texts: { dividerLabel: 'Custom Divider' },
          });

          expect(result.texts?.dividerLabel).toBe('Custom Divider');
          expect(result.texts?.emailLabel).toBe(
            defaultAuthFormConfig.texts?.emailLabel,
          );
          expect(result.texts?.phoneLabel).toBe(
            defaultAuthFormConfig.texts?.phoneLabel,
          );
          expect(result.texts?.termsLabel).toBe(
            defaultAuthFormConfig.texts?.termsLabel,
          );
        });
      });
    });

    describe('override individual nested property without affecting others', () => {
      it('should only change specified nested properties', () => {
        const result = mergeAuthFormConfig({
          texts: { emailLabel: 'Custom Email' },
          theme: { containerClassName: 'custom-container' },
        });

        // Check overridden values
        expect(result.texts?.emailLabel).toBe('Custom Email');
        expect(result.theme?.containerClassName).toBe('custom-container');

        // Check non-overridden nested values remain default
        expect(result.texts?.phoneLabel).toBe(
          defaultAuthFormConfig.texts?.phoneLabel,
        );
        expect(result.theme?.headerTitleClassName).toBe(
          defaultAuthFormConfig.theme?.headerTitleClassName,
        );

        // Check other top-level objects remain default
        expect(result.links).toEqual(defaultAuthFormConfig.links);
      });
    });
  });
});
