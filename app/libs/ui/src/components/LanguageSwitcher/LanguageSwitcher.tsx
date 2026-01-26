'use client';

import { useState, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../utils';
import { useOnClickOutside, useOnEscapeKey } from '../../hooks';
import {
  languageSwitcherVariants,
  dropdownButtonVariants,
  languageListVariants,
  languageItemVariants,
  LanguageSwitcherVariantsProps,
} from './LanguageSwitcher.styles';
import { ChevronDown } from '../../icons';
import {
  LANGUAGES,
  Language,
  getLanguageByCode,
  getLanguageFlag,
} from './languageData';

export type LanguageSwitcherProps = LanguageSwitcherVariantsProps & {
  value: string;
  onChange?: (languageCode: string) => void;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  onNavigate?: (languageCode: string) => void;
  cookieName?: string;
};

/**
 * Side-effect boundary for cookie writing
 * (Nx + functional ESLint compliant)
 */
const setCookie = (name: string, value: string) => {
  if (typeof document === 'undefined') return;

  document.cookie = `${name}=${value}; path=/; max-age=31536000; SameSite=Lax`;
};

export const LanguageSwitcher = ({
  value,
  onChange,
  size = 'lg',
  className,
  placeholder = 'Select language',
  disabled = false,
  cookieName,
  onNavigate,
}: LanguageSwitcherProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedLanguage = getLanguageByCode(value);

  const { t, ready } = useTranslation('common', { useSuspense: false });

  const getDisplayText = () => {
    if (!ready || !t) return placeholder;

    try {
      const translated = t('selectLanguage');
      return translated && translated !== 'selectLanguage'
        ? translated
        : placeholder;
    } catch {
      return placeholder;
    }
  };

  const displayText = getDisplayText();

  const handleClickOutside = useCallback(() => {
    setIsOpen(false);
  }, []);

  useOnClickOutside(dropdownRef, handleClickOutside, isOpen);

  const handleEscapeKey = useCallback(() => {
    setIsOpen(false);
  }, []);

  useOnEscapeKey(handleEscapeKey, isOpen);

  const handleLanguageSelect = useCallback(
    (language: Language) => {
      if (cookieName) {
        setCookie(cookieName, language.code);
      }

      onChange?.(language.code);
      onNavigate?.(language.code);
      setIsOpen(false);
    },
    [cookieName, onChange, onNavigate],
  );

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(prev => !prev);
    }
  };

  return (
    <div
      ref={dropdownRef}
      className={cn(
        languageSwitcherVariants({ size, open: isOpen }),
        className,
      )}
    >
      <button
        type="button"
        className={cn(
          dropdownButtonVariants({ size }),
          disabled && 'cursor-not-allowed opacity-50',
        )}
        onClick={toggleDropdown}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls="language-listbox"
        aria-haspopup="listbox"
        role="combobox"
      >
        <div className="flex items-center gap-3">
          {selectedLanguage ? (
            <>
              <div
                className="flex items-center justify-center rounded-md text-xl"
                role="img"
                aria-label={`${selectedLanguage.label} flag`}
              >
                {getLanguageFlag(selectedLanguage)}
              </div>
              <span className="text-body-sm font-bold">
                {selectedLanguage.label}
              </span>
            </>
          ) : (
            <span className="text-gray-400">{displayText}</span>
          )}
        </div>

        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform duration-300',
            isOpen && 'rotate-180 transform',
          )}
        />
      </button>

      <div
        id="language-listbox"
        className={cn(languageListVariants({ open: isOpen }))}
        role="listbox"
      >
        {LANGUAGES.map(language => {
          const isSelected = language.code === selectedLanguage?.code;

          if (isSelected) return null;

          return (
            <div
              key={language.code}
              className={cn(languageItemVariants({ size }))}
              onClick={() => handleLanguageSelect(language)}
              role="option"
              aria-selected={false}
              tabIndex={0}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleLanguageSelect(language);
                }
              }}
            >
              <div className="flex w-full items-center gap-3">
                <span
                  className="flex items-center justify-center text-xl"
                  role="img"
                  aria-label={`${language.label} flag`}
                >
                  {getLanguageFlag(language)}
                </span>
                <span className="text-body-sm font-bold">{language.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageSwitcher;
