import { createEndpoint } from '../../../core/factory';
import {
  updatePassword as updatePasswordPhp,
  type UpdatePasswordParams,
} from './updatePassword.php';
import { updatePassword as updatePasswordGo } from './updatePassword.go';
import type { TokenProvider } from '../../../../tokenProvider';

export type { UpdatePasswordParams };

export const AUTH_SERVICE_PASSWORD_FLAG = 'AUTH_SERVICE_GO_ENABLED';

const executeEndpoint = createEndpoint<
  unknown,
  { params: UpdatePasswordParams; tokenProvider?: TokenProvider }
>(
  {
    php: async ({ params, tokenProvider }) =>
      updatePasswordPhp(params, tokenProvider),
    go: async ({ params, tokenProvider }) =>
      updatePasswordGo(params, tokenProvider),
  },
  AUTH_SERVICE_PASSWORD_FLAG,
);

export const updatePassword = async (
  params: UpdatePasswordParams,
  tokenProvider?: TokenProvider,
) => {
  return executeEndpoint({ params, tokenProvider });
};
