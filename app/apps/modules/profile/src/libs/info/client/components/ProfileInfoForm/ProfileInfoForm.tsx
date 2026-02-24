'use client';

import { Form } from '@rush88/ui';

import {
  COUNTRY_OPTIONS,
  DATE_OF_BIRTH_DAY_OPTIONS,
  DATE_OF_BIRTH_MONTH_OPTIONS,
  getGenderOptions,
  getDateOfBirthYearOptions,
} from '@rush88/constants';
import { createProfileInfoSchema } from '../../../shared';
import type { ProfileInfoSchema } from '../../../shared';
import { CommunicationBindModals } from './CommunicationBindModals';
import { CommunicationButtons } from './CommunicationButtons';
import { useTranslation } from 'react-i18next';
import { CommunicationModalProvider } from './CommunicationModalContext';

type ProfileInfoFormProps = {
  data?: ProfileInfoSchema | null;
};

export const ProfileInfoForm = ({ data }: ProfileInfoFormProps) => {
  const { t } = useTranslation('info');

  const form = Form.useForm<ProfileInfoSchema>({
    zodSchema: createProfileInfoSchema(t),
    defaultValues: data ?? undefined,
  });

  return (
    <CommunicationModalProvider>
      <Form.Provider
        form={form}
        onSubmit={async formData => {
          /** @TODO Implement backend integration */
          console.log(formData);
        }}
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
            selectProps={{ options: COUNTRY_OPTIONS }}
          />
          <Form.Input
            label={t('address')}
            name="address"
            inputProps={{ placeholder: t('addressPlaceholder') }}
            errorPosition="absolute"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-4 max-lg:col-span-full">
          <Form.Input
            name="city"
            label={t('city')}
            aria-label={t('city')}
            labelSuffix={t('optional')}
            errorPosition="absolute"
            inputProps={{ placeholder: t('cityPlaceholder') }}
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
          <Form.Submit className="h-10.5 w-full max-md:mt-6 md:w-31">
            {t('save')}
          </Form.Submit>
        </div>
      </Form.Provider>

      <CommunicationBindModals />
    </CommunicationModalProvider>
  );
};
