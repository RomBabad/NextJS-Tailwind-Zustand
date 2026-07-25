'use client';

import { FC } from 'react';

import { useGetUserDetailQuery } from '@/entities/user';
import { formatDate } from '@/shared/lib/date';

interface UserDetailWidgetProps {
  id: string;
}

export const UserDetailWidget: FC<UserDetailWidgetProps> = ({ id }) => {
  const { data, isLoading, isError } = useGetUserDetailQuery(id);

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold text-center mb-3 md:text-5xl">Пользователь с ID:{data?.id}</h1>
      </div>
      <div>
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error occurred while fetching user list.</p>}
        {data && (
          <>
            <p>Имя: {data.name}</p>
            <p>Email: {data.email}</p>
            <p>Зарегистрирован: {formatDate(data.createdAt)}</p>
          </>
        )}
      </div>
    </>
  );
};
