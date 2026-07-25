import { LoginRequest, LoginResponse, RefreshResponse, RegisterRequest, RegisterResponse } from '@/entities/auth';
import { API_AUTH, API_BASE } from '@/shared/api/api.base';

export const authApi = {
  /** API - Вход **/
  loginApi: async (params: LoginRequest): Promise<LoginResponse> => {
    const { data } = await API_BASE.post<LoginResponse>('auth/login', params);
    return data;
  },

  /** API - Выход **/
  logoutApi: async () => {
    const { data } = await API_BASE.post('auth/logout');
    return data;
  },

  /** API - Регистрация **/
  registerApi: async (params: RegisterRequest): Promise<RegisterResponse> => {
    const { data } = await API_BASE.post<RegisterResponse>('auth/register', params);
    return data;
  },

  /** API - Refresh Access Token **/
  refreshApi: async () => {
    const { data } = await API_AUTH.post<RefreshResponse>('refresh');

    return data;
  },
};
