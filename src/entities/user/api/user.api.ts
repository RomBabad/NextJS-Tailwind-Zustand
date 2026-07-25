import { API_BASE } from '@/shared/api';
import {
  CreateUserRequest,
  CreateUserResponse,
  GetCurrentUserResponse,
  GetUserDetailResponse,
  GetUserListQueryParams,
  GetUserListResponse,
} from './user.types';

export const userApi = {
  /** API - Get User List **/
  getUserListApi: async (params: GetUserListQueryParams): Promise<GetUserListResponse> => {
    const { data } = await API_BASE.get<GetUserListResponse>('/users', { params });
    return data;
  },

  /** API - Get User Detail **/
  getUserDetailApi: async (id: string): Promise<GetUserDetailResponse> => {
    const { data } = await API_BASE.get<GetUserDetailResponse>(`user/${id}`);
    return data;
  },

  /** API - Create User **/
  createUserApi: async (params: CreateUserRequest): Promise<CreateUserResponse> => {
    const { data } = await API_BASE.post<CreateUserResponse>('user', params);
    return data;
  },

  /** API - Get Current User **/
  getCurrentUserApi: async (): Promise<GetCurrentUserResponse> => {
    const { data } = await API_BASE.get<GetCurrentUserResponse>(`users/me`);
    return data;
  },
};
