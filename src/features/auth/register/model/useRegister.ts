'use client';

import { useRouter } from 'next/navigation';

import { useRegisterMutation } from '@/entities/auth';
import { routes } from '@/shared/routes';

export const useRegister = () => {
  const router = useRouter();

  const { mutateAsync, isPending, isError, error } = useRegisterMutation();

  const registerMutate = async (name: string, email: string, password: string) => {
    await mutateAsync(
      {
        name,
        email,
        password,
      },
      {
        onSuccess: () => router.replace(routes.user.me),
      }
    );
  };

  return { registerMutate, isPending, isError, error };
};
