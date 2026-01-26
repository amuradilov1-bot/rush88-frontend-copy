'use client';

import { useRouter } from 'next/navigation';
import { Modal } from '@rush88/ui';
import { AuthForm, AuthFormProps } from '../AuthForm';

export const AuthModal = (props: AuthFormProps) => {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  return (
    <Modal
      isVisible
      onClose={handleClose}
      variant="default"
      showOnlyChildren
      closeOnOverlayClick={false}
    >
      <AuthForm {...props} onClose={handleClose} />
    </Modal>
  );
};
