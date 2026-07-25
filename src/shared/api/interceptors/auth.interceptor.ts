import { authApi } from '@/entities/auth';
import { useAuthStore } from '@/entities/auth/model/auth.store';
import { API_BASE } from '../api.base';

export const setupAuthInterceptor = () => {
  API_BASE.setRequestInterceptor((config) => {
    const token = useAuthStore.getState().accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  API_BASE.setResponseInterceptor(
    (response) => response,

    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry && originalRequest.url !== 'auth/refresh') {
        originalRequest._retry = true;

        try {
          const { accessToken } = await authApi.refreshApi();

          useAuthStore.getState().setAccessToken(accessToken);

          originalRequest.headers.Authorization = `Bearer ${accessToken}`;

          return API_BASE.instance(originalRequest);
        } catch {
          useAuthStore.getState().clearAccessToken();

          return Promise.reject(error);
        }
      }

      return Promise.reject(error);
    }
  );
};
