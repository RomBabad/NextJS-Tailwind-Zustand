import { useQuery } from '@tanstack/react-query';

import { QueryOptions } from '@/shared/api';
import { userApi } from '../api/user.api';
import { GetUserListError, GetUserListQueryParams, GetUserListResponse } from '../api/user.types';
import { userKeys } from '../user.keys';

export const useGetCurrentUserQuery = (
  params: GetUserListQueryParams = {},
  options: QueryOptions<GetUserListResponse, GetUserListError> = {}
) => {
  const { data, ...rest } = useQuery<GetUserListResponse, GetUserListError>({
    queryKey: userKeys.list(),
    queryFn: () => userApi.getUserListApi(params),
    enabled: options?.enabled ?? true,
    ...options,
  });

  return { data, ...rest };
};
