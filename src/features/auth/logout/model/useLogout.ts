'use client';

import { UseMutationOptions } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { useLogoutMutation } from '@/entities/auth';
import { PATHS } from '@/shared/config/route';

export const useLogout = () => {
  const router = useRouter();

  const { mutate, isPending, isError, error } = useLogoutMutation();

  const logout = async (options?: UseMutationOptions<any, any, any>) => {
    mutate(undefined, {
      ...options,
      onSuccess: () => {
        router.replace(PATHS.AUTH.LOGIN);
      },
    });
  };

  return { logout, isPending, isError, error };
};
