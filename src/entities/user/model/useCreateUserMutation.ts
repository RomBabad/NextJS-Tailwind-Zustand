import { useMutation, useQueryClient } from '@tanstack/react-query';

import { userApi } from '../api/user.api';
import { CreateUserError, CreateUserRequest, CreateUserResponse } from '../api/user.types';
import { userKeys } from '../user.keys';

export const useCreateUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<CreateUserResponse, CreateUserError, CreateUserRequest>({
    mutationKey: userKeys.create(),
    mutationFn: (params) => userApi.createUserApi(params),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userKeys.list(),
      });
    },
  });
};
