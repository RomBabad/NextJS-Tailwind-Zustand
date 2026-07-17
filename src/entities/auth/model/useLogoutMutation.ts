import { useMutation } from '@tanstack/react-query';

import { authApi, authKeys } from '@/entities/auth';

export const useLogoutMutation = () => {
  return useMutation({
    mutationKey: authKeys.logout(),
    mutationFn: authApi.logoutApi,
  });
};
