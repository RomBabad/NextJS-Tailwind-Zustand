'use client';

import { UseMutationOptions } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { LoginError, LoginRequest, LoginResponse, useLoginMutation } from '@/entities/auth';
import { PATHS } from '@/shared/config/route';

export const useLogin = () => {
  const router = useRouter();

  const { mutateAsync, isPending, isError, error } = useLoginMutation();

  const loginMutate = async (
    email: string,
    password: string,
    options?: UseMutationOptions<LoginResponse, LoginError, LoginRequest>
  ) => {
    await mutateAsync(
      {
        email,
        password,
      },
      {
        ...options,
        onSuccess: () => router.replace(PATHS.MEET.LIST),
      }
    );
  };

  return { loginMutate, isPending, isError, error };
};
