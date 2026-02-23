'use client';

import { useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useOnClickOutside, useOnEscapeKey } from '../../hooks';
import { ChevronDown } from '../../icons';
import { cn } from '../../utils';

import {
  dropdownButtonBase,
  languageItemBase,
  languageItemSelected,
  languageItemUnselected,
  languageListBase,
  languageListClosed,
  languageListOpen,
  languageSwitcherBase,
} from './LanguageSwitcher.styles';
import {
  getLanguageByCode,
  getLanguageFlag,
  Language,
  LANGUAGES,
} from './languageData';

export type LanguageSwitcherProps = {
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
    <div ref={dropdownRef} className={cn(languageSwitcherBase, className)}>
      <button
        type="button"
        className={cn(
          dropdownButtonBase,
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
              <span className="text-body-sm hidden font-bold md:block">
                {selectedLanguage.label}
              </span>
            </>
          ) : (
            <span className="text-gray-400">{displayText}</span>
          )}
        </div>

        <ChevronDown
          className={cn(
            'hidden h-4 w-4 transition-transform duration-300 md:block',
            isOpen && 'rotate-180 transform',
          )}
        />
      </button>

      <div
        id="language-listbox"
        className={cn(
          languageListBase,
          isOpen ? languageListOpen : languageListClosed,
        )}
        role="listbox"
      >
        {LANGUAGES.map(language => {
          const isSelected = language.code === selectedLanguage?.code;
          if (isSelected) return null;

          return (
            <div
              key={language.code}
              className={cn(
                languageItemBase,
                isSelected ? languageItemSelected : languageItemUnselected,
              )}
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
              <div className="flex w-full items-center justify-center gap-3 md:justify-start">
                <span
                  className="flex items-center justify-center text-xl"
                  role="img"
                  aria-label={`${language.label} flag`}
                >
                  {getLanguageFlag(language)}
                </span>
                <span className="text-body-sm hidden font-bold md:block">
                  {language.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageSwitcher;
