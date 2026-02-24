'use client';

import { Button } from '@rush88/ui';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import NoAvatar from 'public/images/no-avatar.png';
import { TAvatar } from '../../shared';

type CurrentAvatarProps = {
  currentAvatar: TAvatar | undefined;
  onRemove: () => void;
  onSave: () => void;
};

const CurrentAvatar = ({
  currentAvatar,
  onRemove,
  onSave,
}: CurrentAvatarProps) => {
  const { t } = useTranslation('common');

  return (
    <div className="flex flex-1 justify-center">
      <div className="mx-auto flex w-full max-w-63 min-w-63 shrink-0 flex-col gap-3 md:max-w-101 md:gap-5">
        {currentAvatar ? (
          <div className="bg-primary-200 after:border-side-menu-150 relative mx-auto h-48 w-44 after:pointer-events-none after:absolute after:top-0 after:left-0 after:z-1 after:h-full after:w-full after:border-3 after:content-[''] md:h-89 md:w-75 lg:h-118 lg:w-101">
            <Image
              className="h-full w-full object-cover"
              src={currentAvatar.url}
              alt={t('profile.avatar.avatar', { defaultValue: 'Avatar' })}
              width={404}
              height={440}
            />
          </div>
        ) : (
          <div className="bg-tertiary-410 mx-auto flex h-48 w-44 flex-col items-center gap-1 rounded-sm px-6 py-3 md:h-89 md:w-75 lg:h-118 lg:w-101 lg:gap-6 lg:p-6">
            <div className="w-full max-w-32 md:max-h-55 md:max-w-57 lg:max-h-68 lg:max-w-72">
              <Image
                className="w-full"
                src={NoAvatar}
                alt={t('profile.avatar.avatar', { defaultValue: 'Avatar' })}
                width={288}
                height={274}
              />
            </div>
            <p className="text-body-sm max-w-23 text-center font-semibold text-white/67 md:max-w-40 md:text-2xl lg:max-w-45 lg:text-3xl">
              {t('profile.avatar.not_selected', {
                defaultValue: 'Avatar not\u00A0selected',
              })}
            </p>
          </div>
        )}

        <div className="flex shrink-0 gap-5">
          <Button
            onClick={onSave}
            className="text-body-xs lg:text-body-md flex-1 px-4 py-2"
            variant="primary"
          >
            {t('profile.avatar.save', { defaultValue: 'Save' })}
          </Button>
          <Button
            onClick={onRemove}
            className="text-body-xs lg:text-body-md flex-1 px-4 py-2"
            variant="secondary"
          >
            {t('profile.avatar.remove', { defaultValue: 'Remove Avatar' })}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CurrentAvatar;
