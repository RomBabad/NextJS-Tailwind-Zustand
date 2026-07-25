import { useMutation } from '@tanstack/react-query';

import { authApi } from '../api/auth.api';
import { authKeys } from '../api/auth.keys';
import { useAuthStore } from './auth.store';
import {
  LoginError,
  LoginRequest,
  LoginResponse,
  RegisterError,
  RegisterRequest,
  RegisterResponse,
} from './auth.types';

export const useRegisterMutation = () => {
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  return useMutation<RegisterResponse, RegisterError, RegisterRequest>({
    mutationKey: authKeys.register(),
    mutationFn: authApi.registerApi,
    onSuccess(data) {
      setAccessToken(data.accessToken);
    },
  });
};

export const useLoginMutation = () => {
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  return useMutation<LoginResponse, LoginError, LoginRequest>({
    mutationKey: authKeys.login(),
    mutationFn: authApi.loginApi,
    onSuccess(data) {
      setAccessToken(data.accessToken);
    },
  });
};

export const useLogoutMutation = () => {
  const clear = useAuthStore((state) => state.clearAccessToken);

  return useMutation({
    mutationKey: authKeys.logout(),
    mutationFn: authApi.logoutApi,
    onSuccess() {
      clear();
    },
  });
};
