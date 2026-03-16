'use client';

import { Form } from '@rush88/ui';
import { type CountryOption, type CityOption, type User } from '@rush88/api';
import { useClientUserQuery } from '../hooks/useClientUserQuery';
import { useClientPatchUserMutation } from '../hooks/useClientPatchUserMutation';
import {
  DATE_OF_BIRTH_DAY_OPTIONS,
  DATE_OF_BIRTH_MONTH_OPTIONS,
  getGenderOptions,
  getDateOfBirthYearOptions,
} from '@rush88/constants';
import { useTranslation } from 'react-i18next';

import { createProfileInfoSchema } from '../../../shared';
import type { ProfileInfoSchema } from '../../../shared';
import { mapUserToProfile } from '../../../shared';
import { mapProfileToUserPatch } from '../../../shared';
import { CommunicationBindModals } from './CommunicationBindModals';
import { CommunicationButtons } from './CommunicationButtons';
import { CommunicationModalProvider } from './CommunicationModalContext';
import { useCityOptions } from './hooks/useCityOptions';

type ProfileInfoFormProps = {
  data?: ProfileInfoSchema | null;
  countries: CountryOption[];
  cities: CityOption[];
};

export const ProfileInfoForm = ({
  data,
  countries,
  cities,
}: ProfileInfoFormProps) => {
  const { t } = useTranslation('info');

  const { data: user } = useClientUserQuery();
  const patchUserMutation = useClientPatchUserMutation();

  const form = Form.useForm<ProfileInfoSchema>({
    zodSchema: createProfileInfoSchema(t),
    defaultValues:
      data ?? (user ? mapUserToProfile(user, countries) : undefined),
  });

  const countryOptions = countries.map(country => ({
    label: country.name,
    value: country.iso2,
  }));

  const selectedCountryIso2 = form.watch('country');
  const currentCityValue = form.watch('city');

  const cityOptions = useCityOptions({
    cities,
    selectedCountryIso2,
    currentCityValue,
  });

  const handleSubmit = async (formData: ProfileInfoSchema) => {
    const selectedCountry = countries.find(
      country => country.iso2 === formData.country,
    );

    const selectedCity = formData.city
      ? cities.find(city => city.name === formData.city)
      : undefined;

    const payload: Partial<User> = {
      ...mapProfileToUserPatch(formData),
      country_id: selectedCountry?.id,
      // non-User field, but accepted by backend
      ...(selectedCity ? { city_id: selectedCity.id } : {}),
      // Preserve username from API on every patch
      name: user?.name ?? '',
    };

    await patchUserMutation.mutateAsync(payload);
  };

  return (
    <CommunicationModalProvider>
      <Form.Provider
        form={form}
        onSubmit={handleSubmit}
        className="grid w-full min-w-0 grid-cols-1 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
      >
        <div className="flex min-w-0 flex-col gap-4">
          <Form.Input
            name="firstName"
            label={t('firstName')}
            errorPosition="absolute"
            inputProps={{ placeholder: t('firstNamePlaceholder') }}
          />
          <Form.Input
            name="lastName"
            label={t('lastName')}
            errorPosition="absolute"
            inputProps={{ placeholder: t('lastNamePlaceholder') }}
          />

          <div className="grid grid-cols-3 items-end gap-2.5">
            <Form.Select
              name="day"
              label={t('dateOfBirth')}
              aria-label={t('ariaLabelDateOfBirthDay')}
              errorPosition="absolute"
              selectProps={{ options: DATE_OF_BIRTH_DAY_OPTIONS }}
            />
            <Form.Select
              name="month"
              aria-label={t('ariaLabelDateOfBirthMonth')}
              errorPosition="absolute"
              selectProps={{ options: DATE_OF_BIRTH_MONTH_OPTIONS }}
            />
            <Form.Select
              name="year"
              aria-label={t('ariaLabelDateOfBirthYear')}
              errorPosition="absolute"
              selectProps={{ options: getDateOfBirthYearOptions() }}
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <Form.Select
            name="gender"
            label={t('gender')}
            aria-label={t('gender')}
            errorPosition="absolute"
            selectProps={{ options: getGenderOptions(t) }}
          />
          <Form.Select
            name="country"
            label={t('country')}
            aria-label={t('country')}
            errorPosition="absolute"
            selectProps={{ options: countryOptions }}
          />
          <Form.Input
            label={t('address')}
            name="address"
            inputProps={{ placeholder: t('addressPlaceholder') }}
            errorPosition="absolute"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-4 max-lg:col-span-full">
          <Form.Select
            name="city"
            label={t('city')}
            aria-label={t('city')}
            labelSuffix={t('optional')}
            errorPosition="absolute"
            selectProps={{ options: cityOptions }}
          />
          <Form.Input
            name="zipCode"
            label={t('zipCode')}
            labelSuffix={t('optional')}
            errorPosition="absolute"
            inputProps={{ placeholder: t('zipCodePlaceholder') }}
          />
          <Form.Input
            name="state"
            label={t('state')}
            labelSuffix={t('optional')}
            errorPosition="absolute"
            inputProps={{ placeholder: t('statePlaceholder') }}
          />
        </div>

        <div className="col-span-full flex flex-col items-center justify-between gap-4 md:flex-row">
          <CommunicationButtons className="order-last md:order-first" />
          <Form.Submit
            disabled={patchUserMutation.isPending}
            className="h-10.5 w-full max-md:mt-6 md:w-31"
          >
            {t('save')}
          </Form.Submit>
        </div>
      </Form.Provider>

      <CommunicationBindModals />
    </CommunicationModalProvider>
  );
};
