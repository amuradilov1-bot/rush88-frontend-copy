'use client';

import { useState, useEffect, useMemo } from 'react';
import { Input, Popover, Command, Button } from '../../components';
import ReactCountryFlag from 'react-country-flag';
import { useTranslation } from 'react-i18next';

import metadataRaw from 'libphonenumber-js/metadata.max.json';

const metadata = metadataRaw as {
  countries: Record<string, unknown[]>;
};

type CountryCode = keyof typeof metadata.countries;

type PhoneCountry = {
  code: CountryCode;
  callingCode: string;
  name: string | null;
  maxLength: number;
  minLength: number;
};

const SORTED_COUNTRIES: readonly PhoneCountry[] = Object.entries(
  metadata.countries,
)
  .map(([code, data]) => {
    const callingCode = String(data[0] ?? '');
    const possibleLengthsRaw = data[3];
    const possibleLengths = Array.isArray(possibleLengthsRaw)
      ? (possibleLengthsRaw.filter(n => typeof n === 'number') as number[])
      : [];

    if (possibleLengths.length === 0) return null;

    const maxL = Math.max(...possibleLengths);
    const minL = Math.min(...possibleLengths);

    const name =
      new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || null;

    return {
      code: code as CountryCode,
      callingCode,
      name,
      maxLength: maxL,
      minLength: minL,
    } satisfies PhoneCountry;
  })
  .filter((c): c is PhoneCountry => c !== null)
  .sort((a, b) => (a.name ?? a.code).localeCompare(b.name ?? b.code));

type PhoneNumberInputProps = {
  value: string | null;
  countryCode: CountryCode | null;
  placeholder?: string;
  onInputChange: (newValue: string) => void;
  onCountryCodeChange: (newCountryCode: CountryCode | null) => void;
};

export const PhoneNumberInput = ({
  value,
  countryCode,
  placeholder,
  onInputChange,
  onCountryCodeChange,
}: PhoneNumberInputProps) => {
  const [isPopoverVisible, setIsPopoverVisible] = useState(false);
  const { t } = useTranslation('common');

  const selectedCountry = useMemo(
    () => SORTED_COUNTRIES.find(c => c.code === countryCode) ?? null,
    [countryCode],
  );

  const [localNumber, setLocalNumber] = useState('');

  useEffect(() => {
    if (!selectedCountry) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocalNumber('');
      return;
    }

    const prefix = `+${selectedCountry.callingCode}`;
    if (value?.startsWith(prefix)) {
      const nationalPart = value.slice(prefix.length);
      setLocalNumber(nationalPart);
    } else {
      setLocalNumber('');
    }
  }, [value, selectedCountry]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedCountry) return;

    const digits = e.target.value.replace(/\D/g, '');

    if (digits.length > selectedCountry.maxLength) return;

    setLocalNumber(digits);

    const fullNumber = digits ? `+${selectedCountry.callingCode}${digits}` : '';
    onInputChange(fullNumber);
  };

  const handleCountrySelect = (country: PhoneCountry) => {
    onCountryCodeChange(country.code);

    setLocalNumber('');
    onInputChange('');
  };

  const renderLabel = (country: PhoneCountry) => (
    <div className="flex items-center gap-2 text-base font-medium">
      <ReactCountryFlag
        countryCode={country.code}
        svg
        className="h-4! w-6! rounded-xs object-cover"
      />
      <span>+{country.callingCode}</span>
      <span>{country.name ?? country.code}</span>
    </div>
  );

  return (
    <div className="relative z-10 flex h-9 w-full items-stretch gap-3 sm:h-10.5">
      <Popover.Root open={isPopoverVisible} onOpenChange={setIsPopoverVisible}>
        <Popover.Trigger asChild>
          <Button
            variant="tertiary"
            className="hover:bg-tertiary-700 bg-tertiary-700 flex max-w-26 items-center justify-center rounded-sm px-1 py-2.5 pl-4 text-base font-medium text-white"
          >
            {selectedCountry ? (
              <>
                <ReactCountryFlag
                  countryCode={selectedCountry.code}
                  svg
                  className="h-3.5! w-4.5! rounded-xs object-cover"
                />
                <span className="ml-2">+{selectedCountry.callingCode}</span>
              </>
            ) : (
              <span>{t('countryCodePicker.code')}</span>
            )}
          </Button>
        </Popover.Trigger>

        <Popover.Content className="bg-tertiary-550 max-h-96 w-80 overflow-hidden rounded-sm p-0">
          <Command.Root>
            <Command.Input
              className="placeholder:text-brand-text-100 m-0 h-auto w-full border-0 bg-transparent p-3 text-white focus:outline-none"
              placeholder={t('countryCodePicker.search')}
            />

            <Command.List className="max-h-80 overflow-y-auto border-none">
              {SORTED_COUNTRIES.map(country => (
                <Command.Item
                  key={country.code}
                  value={`${country.callingCode} ${country.name ?? country.code}`}
                  className="data-[selected=true]:bg-tertiary-340 cursor-pointer border-none px-3 py-2"
                  onSelect={() => {
                    handleCountrySelect(country);
                    setIsPopoverVisible(false);
                  }}
                >
                  {renderLabel(country)}
                </Command.Item>
              ))}
            </Command.List>
          </Command.Root>
        </Popover.Content>
      </Popover.Root>

      <Input.Text
        dataSlot="input-group-control"
        placeholder={placeholder || t('countryCodePicker.number')}
        value={localNumber}
        onChange={handlePhoneChange}
        className="bg-tertiary-700 placeholder:text-brand-text-100 w-full rounded-sm font-medium text-white"
        disabled={!selectedCountry}
      />
    </div>
  );
};
