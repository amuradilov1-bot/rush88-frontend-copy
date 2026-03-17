'use client';

import { useState, useEffect, useMemo } from 'react';
import { Input, Popover, Command, Button } from '../../components';
import ReactCountryFlag from 'react-country-flag';
import { useTranslation } from 'react-i18next';
import {
  PHONE_COUNTRIES,
  type PhoneCountry,
  type PhoneCountryCode,
} from '@casino/constants';

type PhoneNumberInputProps = {
  value: string | null;
  countryCode: PhoneCountryCode | null;
  placeholder?: string;
  onInputChange: (newValue: string) => void;
  onCountryCodeChange: (newCountryCode: PhoneCountryCode | null) => void;
  'data-testid'?: string;
};

export const PhoneNumberInput = ({
  value,
  countryCode,
  placeholder,
  onInputChange,
  onCountryCodeChange,
  'data-testid': dataTestId,
}: PhoneNumberInputProps) => {
  const [isPopoverVisible, setIsPopoverVisible] = useState(false);
  const { t } = useTranslation('shell');

  const selectedCountry = useMemo(
    () =>
      PHONE_COUNTRIES.find(c => c.code === countryCode) ??
      PHONE_COUNTRIES.find(c => c.code === 'US'),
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
              {PHONE_COUNTRIES.map(country => (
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
        data-testid={dataTestId}
      />
    </div>
  );
};
