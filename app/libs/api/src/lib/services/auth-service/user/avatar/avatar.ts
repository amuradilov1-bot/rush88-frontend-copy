import { createSimpleEndpoint } from '../../../core/factory';
import { deleteAvatar as deleteAvatarGo } from './delete.go';
import { deleteAvatar as deleteAvatarPhp } from './delete.php';

export const DELETE_AVATAR_FLAG = 'AUTH_SERVICE_GO_ENABLED';

export const deleteAvatar = createSimpleEndpoint<unknown>(
  {
    go: deleteAvatarGo,
    php: deleteAvatarPhp,
  },
  DELETE_AVATAR_FLAG,
);
