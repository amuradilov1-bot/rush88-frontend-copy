import { PROFILE_ROUTES } from '@/libs/common/shared/routes';
import { redirect } from 'next/navigation';

export default function ProfilePage() {
  redirect(PROFILE_ROUTES.dashboard);
}
