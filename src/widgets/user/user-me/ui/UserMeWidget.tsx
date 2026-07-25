'use client';

import { Loader } from 'lucide-react';

import { useGetUserListQuery } from '@/entities/user/model/useGetUserListQuery';
import { useLogout } from '@/features/auth/logout';
import { Button } from '@/shared/ui/shadcn/button';

export const UserMeWidget = () => {
  const { data, isLoading, isError } = useGetUserListQuery({});
  const { logout } = useLogout();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[40vh] animate-pulse" aria-label="Загрузка пользователя">
        <Loader className="w-14 h-14 text-indigo-500" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] bg-red-50 rounded-xl shadow p-6 mx-auto max-w-xl">
        <h2 className="text-2xl font-bold text-red-600 mb-2" role="alert">
          Ошибка загрузки пользователя
        </h2>
        <p className="text-gray-700 text-center">
          Не удалось получить данные пользователя. Пожалуйста, проверьте подключение к интернету или попробуйте обновить
          страницу.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gradient-to-bl from-indigo-100 to-white rounded-xl shadow-lg p-6 md:p-10 mx-auto max-w-xl">
      <Button onClick={() => logout()}>Выйти</Button>
      <div className="relative">
        <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-400 shadow-md flex items-center justify-center mb-4 border-4 border-white">
          <span className="text-white text-5xl md:text-7xl font-semibold select-none">
            {data?.name?.[0]?.toUpperCase() ?? '?'}
          </span>
        </div>
        <div
          className="absolute -bottom-2 -right-2 bg-green-400 border-2 border-white w-6 h-6 rounded-full shadow-lg"
          aria-label="Online"
        ></div>
      </div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-2 mt-2">{data?.name}</h1>
      <span className="text-gray-500 text-[16px] mb-3 text-center block">Профиль пользователя</span>
      <div className="w-full flex flex-col gap-4 items-center bg-white border border-gray-200 rounded-lg shadow p-6 mt-2">
        <div className="flex flex-col items-center gap-1">
          <p className="text-base text-gray-700 font-semibold">ФИО:</p>
          <span className="text-lg font-medium text-indigo-700">{data?.name ?? '—'}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <p className="text-base text-gray-700 font-semibold">Email:</p>
          <span className="text-lg font-medium text-indigo-700">{data?.email ?? '—'}</span>
        </div>
      </div>
    </div>
  );
};
