'use client';

import { UseMutationOptions } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { RegisterError, RegisterRequest, RegisterResponse, useRegisterMutation } from '@/entities/auth';
import { PATHS } from '@/shared/config/route';

export const useRegister = () => {
  const router = useRouter();

  const { mutateAsync, isPending, isError, error } = useRegisterMutation();

  const registerMutate = async (
    firstname: string,
    email: string,
    password: string,
    options?: UseMutationOptions<RegisterResponse, RegisterError, RegisterRequest>
  ) => {
    await mutateAsync(
      {
        firstname,
        email,
        password,
      },
      {
        ...options,
        onSuccess: () => router.replace(PATHS.AUTH.LOGIN),
      }
    );
  };

  return { registerMutate, isPending, isError, error };
};
