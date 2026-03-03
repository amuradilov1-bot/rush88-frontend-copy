export { AUTH_SERVICE_BASE_URL, AUTH_SERVICE_DEFAULT_FLAG } from './config';

// User endpoints
export { AUTH_SERVICE_USER_V2_FLAG, getUser } from './user/user';
export type { User } from './user/user';
export {
  getUserQueryKey as authServiceUserQueryKey,
  useGetUserQuery as useUserQuery,
} from './user/useGetUserQuery';

// Avatar endpoints
export { useDeleteAvatarMutation } from './user/avatar/useDeleteAvatarMutation';
export { DELETE_AVATAR_FLAG, deleteAvatar } from './user/avatar/avatar';

// Password endpoints
export { updatePassword } from './user/password';
export type { UpdatePasswordParams } from './user/password';
