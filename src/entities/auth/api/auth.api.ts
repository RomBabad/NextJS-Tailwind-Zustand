import { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '@/entities/auth';
import { API_AUTH } from '@/shared/api/api.base';

export const authApi = {
  /** API - Вход **/
  loginApi: async (params: LoginRequest): Promise<LoginResponse> => {
    const { data } = await API_AUTH.post<LoginResponse>('login', params);
    return data;
  },

  /** API - Выход **/
  logoutApi: async () => {
    const { data } = await API_AUTH.post('logout');
    return data;
  },

  /** API - Регистрация **/
  registerApi: async (params: RegisterRequest): Promise<RegisterResponse> => {
    const { data } = await API_AUTH.post<RegisterResponse>('register', params);
    return data;
  },
};
