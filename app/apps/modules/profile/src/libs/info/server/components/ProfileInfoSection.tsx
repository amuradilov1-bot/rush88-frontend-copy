import { Text } from '@casino/ui';
import { ProfileInfoForm } from '../../client/components';
import type { ProfileInfoSchema } from '../../shared';
import type { CountryOption, CityOption } from '@casino/api';
import { getTranslation } from '@/libs/i18n';

type ProfileInfoSectionProps = {
  data: ProfileInfoSchema;
  countries: CountryOption[];
  cities: CityOption[];
};

export const ProfileInfoSection = async ({
  data,
  countries,
  cities,
}: ProfileInfoSectionProps) => {
  const { t } = await getTranslation(['info']);

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-6">
      <Text variant="bodyLg" weight="semibold" as="h3" className="text-white">
        {t('personalInformation')}
      </Text>

      <ProfileInfoForm data={data} countries={countries} cities={cities} />
    </section>
  );
};
