import { Text } from '@rush88/ui';
import { getTranslation } from '@/libs/i18n';
import { UserInfoForms } from '../../client/components';
import type { UserInfoSchema } from '../../shared';

type UserInfoSectionProps = {
  data: UserInfoSchema;
};

export const UserInfoSection = async ({ data }: UserInfoSectionProps) => {
  const { t } = await getTranslation(['info']);

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-6">
      <Text variant="bodyLg" weight="semibold" as="h3" className="text-white">
        {t('userInfo')}
      </Text>

      <UserInfoForms data={data} />
    </section>
  );
};
