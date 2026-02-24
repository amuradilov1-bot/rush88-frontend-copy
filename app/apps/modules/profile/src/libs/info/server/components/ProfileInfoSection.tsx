import { Text } from '@rush88/ui';
import { ProfileInfoForm } from '../../client/components';
import { getProfileInfo } from '../__mock__';
import { getTranslation } from '@/libs/i18n/getTranslation';

export const ProfileInfoSection = async () => {
  const [{ t }, profileInfo] = await Promise.all([
    getTranslation(['info']),
    getProfileInfo(),
  ]);

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-6">
      <Text variant="bodyLg" weight="semibold" as="h3" className="text-white">
        {t('personalInformation')}
      </Text>

      <ProfileInfoForm data={profileInfo} />
    </section>
  );
};
