'use client';

import Link from 'next/link';

import { useGetUserListQuery } from '@/entities/user/model/useGetUserListQuery';
import { cn } from '@/shared/lib/cn';
import { formatDate } from '@/shared/lib/date';
import { routes } from '@/shared/routes';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/shadcn/table';

export const UserListWidget = () => {
  const { data, isLoading, isError } = useGetUserListQuery({});

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold text-center mb-3 md:text-5xl">Список пользователей</h1>
      </div>
      <div>
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error occurred while fetching user list.</p>}
        {data && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px] p-3">ID</TableHead>
                <TableHead className="flex-1 p-3">Name</TableHead>
                <TableHead className="w-[150px] p-3">Email</TableHead>
                <TableHead className="w-[150px] p-3">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.users.map((user) => {
                const userHref = routes.user.detail(String(user.id));

                return (
                <TableRow key={user.id}>
                  <TableCell className={cn('p-0')}>
                    <Link href={userHref} className="block w-full p-3">
                      {user.id}
                    </Link>
                  </TableCell>
                  <TableCell className={cn('p-0')}>
                    <Link href={userHref} className="block w-full p-3">
                      {user.name}
                    </Link>
                  </TableCell>
                  <TableCell className={cn('p-0')}>
                    <Link href={userHref} className="block w-full p-3">
                      {user.email}
                    </Link>
                  </TableCell>
                  <TableCell className={cn('p-0')}>
                    <Link href={userHref} className="block w-full p-3">
                      {formatDate(user.createdAt)}
                    </Link>
                  </TableCell>
                </TableRow>
              )})}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
};
