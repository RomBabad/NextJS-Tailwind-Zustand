'use client';

import { useRouter } from 'next/navigation';

import { useLogoutMutation } from '@/entities/auth';
import { routes } from '@/shared/routes';

export const useLogout = () => {
  const router = useRouter();

  const { mutate, isPending, isError, error } = useLogoutMutation();

  const logout = async () => {
    mutate(undefined, {
      onSuccess: () => router.replace(routes.auth.login),
    });
  };

  return { logout, isPending, isError, error };
};
