import { Button } from '@rush88/ui';

import { getTranslation } from '@/libs/i18n/getTranslation';

export default async function Index() {
  const { t } = await getTranslation(['common']);

  return (
    <div className="flex flex-col">
      <Button variant="primary" size="sm">
        {t('welcome.title')}
      </Button>
      <Button variant="secondary" size="md" fit>
        {t('welcome.subtitle')}
      </Button>
    </div>
  );
}
