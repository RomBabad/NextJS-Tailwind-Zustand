import { useQuery } from '@tanstack/react-query';

import { QueryOptions } from '@/shared/api';
import { userApi } from '../api/user.api';
import { GetUserDetailError, GetUserDetailResponse } from '../api/user.types';
import { userKeys } from '../user.keys';

export const useGetUserDetailQuery = (
  id: string,
  options: QueryOptions<GetUserDetailResponse, GetUserDetailError> = {}
) => {
  const { data, ...rest } = useQuery<GetUserDetailResponse, GetUserDetailError>({
    queryKey: userKeys.detail(id),
    queryFn: () => userApi.getUserDetailApi(id),
    enabled: options?.enabled ?? true,
    ...options,
  });

  return { data, ...rest };
};
