import Link from 'next/link';
import { Button, MakeDepositIcon } from '@rush88/ui';
import { getTranslation } from '@/libs/i18n/getTranslation';
import { PROFILE_ROUTES } from '@/libs/common/shared/routes';

export const DepositButton = async () => {
  const { t } = await getTranslation(['wallet']);

  return (
    <Button
      asChild
      size="sm"
      fit
      icon
      iconPosition="left"
      className="mt-2 mr-4 ml-2 font-semibold sm:mt-4 sm:mr-8"
    >
      <Link href={PROFILE_ROUTES.deposit}>
        <MakeDepositIcon className="text-secondary" />
        {t('deposit')}
      </Link>
    </Button>
  );
};
