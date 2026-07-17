import { useMutation } from '@tanstack/react-query';

import { authApi, authKeys, RegisterError, RegisterRequest, RegisterResponse } from '@/entities/auth';

export const useRegisterMutation = () => {
  return useMutation<RegisterResponse, RegisterError, RegisterRequest>({
    mutationKey: authKeys.register(),
    mutationFn: authApi.registerApi,
  });
};
