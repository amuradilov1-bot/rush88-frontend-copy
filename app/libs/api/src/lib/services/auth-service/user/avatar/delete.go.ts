import { fetchWrapper } from '../../../../fetch/fetchWrapper';
import { AUTH_SERVICE_BASE_URL } from '../../config';
import { normalizer } from '../user.php';

export async function deleteAvatar(): Promise<unknown> {
  const response = await fetchWrapper(
    `${AUTH_SERVICE_BASE_URL}/auth-service/v2/user/avatar`,
    {
      method: 'DELETE',
    },
  );

  return normalizer(response);
}
