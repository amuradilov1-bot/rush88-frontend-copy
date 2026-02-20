import { createSimpleEndpoint } from '../../core/factory';
import { getUser as getUserGo } from './user.go';
import { getUser as getUserPhp, type User } from './user.php';

export type { User } from './user.php';

export const AUTH_SERVICE_USER_V2_FLAG = 'AUTH_SERVICE_GO_ENABLED';

export const getUser = createSimpleEndpoint<User>(
  {
    go: getUserGo,
    php: getUserPhp,
  },
  AUTH_SERVICE_USER_V2_FLAG,
);
