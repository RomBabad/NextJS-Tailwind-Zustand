import { useMutation } from '@tanstack/react-query';

import { authApi, authKeys, LoginError, LoginRequest, LoginResponse } from '@/entities/auth';

export const useLoginMutation = () => {
  return useMutation<LoginResponse, LoginError, LoginRequest>({
    mutationKey: authKeys.login(),
    mutationFn: authApi.loginApi,
  });
};
