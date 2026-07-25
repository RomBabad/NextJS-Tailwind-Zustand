import { useQuery } from '@tanstack/react-query';

import { QueryOptions } from '@/shared/api';
import { userApi } from '../api/user.api';
import { GetCurrentUserError, GetCurrentUserResponse } from '../api/user.types';
import { userKeys } from '../user.keys';

export const useGetUserListQuery = (options: QueryOptions<GetCurrentUserResponse, GetCurrentUserError> = {}) => {
  const { data, ...rest } = useQuery<GetCurrentUserResponse, GetCurrentUserError>({
    queryKey: userKeys.me(),
    queryFn: userApi.getCurrentUserApi,
    enabled: options?.enabled ?? true,
    ...options,
  });

  return { data, ...rest };
};
