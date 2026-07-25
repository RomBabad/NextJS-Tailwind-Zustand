'use client';

import { useEffect, useState } from 'react';

import { authApi } from '@/entities/auth';
import { useAuthStore } from '@/entities/auth/model/auth.store';
import { setupAuthInterceptor } from '@/shared/api/interceptors/auth.interceptor';

export function ApiProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setupAuthInterceptor();

    const init = async () => {
      try {
        const { accessToken } = await authApi.refreshApi();

        useAuthStore.getState().setAccessToken(accessToken);
      } catch {
        useAuthStore.getState().clearAccessToken();
      } finally {
        useAuthStore.getState().setInitialized(true);

        setLoading(false);
      }
    };

    void init();
  }, []);

  if (loading) {
    return null;
    // либо Loader
  }

  return children;
}
