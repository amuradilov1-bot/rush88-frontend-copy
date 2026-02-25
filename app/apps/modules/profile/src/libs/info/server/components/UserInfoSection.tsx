import { Text } from '@rush88/ui';
import { getTranslation } from '@/libs/i18n/getTranslation';
import { UserInfoForms } from '../../client/components';
import { getUserInfo } from '../__mock__';

export const UserInfoSection = async () => {
  const [{ t }, userInfo] = await Promise.all([
    getTranslation(['info']),
    getUserInfo(),
  ]);

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-6">
      <Text variant="bodyLg" weight="semibold" as="h3" className="text-white">
        {t('userInfo')}
      </Text>

      <UserInfoForms data={userInfo} />
    </section>
  );
};
