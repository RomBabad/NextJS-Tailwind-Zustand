'use client';

import { useRouter } from 'next/navigation';

import { useLoginMutation } from '@/entities/auth';
import { routes } from '@/shared/routes';

export const useLogin = () => {
  const router = useRouter();

  const { mutateAsync, isPending, isError, error } = useLoginMutation();

  const loginMutate = async (email: string, password: string) => {
    const response = await mutateAsync(
      {
        email,
        password,
      },
      {
        onSuccess: () => router.replace(routes.user.me),
      }
    );

    return response;
  };

  return {
    loginMutate,
    isPending,
    isError,
    error,
  };
};
