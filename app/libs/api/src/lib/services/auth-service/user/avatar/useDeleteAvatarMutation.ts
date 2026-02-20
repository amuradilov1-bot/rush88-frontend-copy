import { createSimpleMutationHook } from '../../../core/hooks';
import { deleteAvatar } from './avatar';

export const useDeleteAvatarMutation =
  createSimpleMutationHook<unknown>(deleteAvatar);
