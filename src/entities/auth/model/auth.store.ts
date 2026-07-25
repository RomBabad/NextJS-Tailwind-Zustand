import { create } from 'zustand';

interface AuthState {
  accessToken: string | null;
  initialized: boolean;

  setAccessToken: (token: string) => void;
  clearAccessToken: () => void;
  setInitialized: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  initialized: false,

  setAccessToken: (token) =>
    set({
      accessToken: token,
    }),

  clearAccessToken: () =>
    set({
      accessToken: null,
    }),

  setInitialized: (initialized) =>
    set({
      initialized,
    }),
}));
