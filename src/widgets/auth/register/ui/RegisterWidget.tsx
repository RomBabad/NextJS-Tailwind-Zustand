import Link from 'next/link';

import { RegisterForm } from '@/features/auth/register';
import { routes } from '@/shared/routes';
import { Button } from '@/shared/ui/shadcn/button';

export const RegisterWidget = () => {
  return (
    <>
      <div>
        <h1 className="text-3xl font-bold text-center mb-3 md:text-5xl">Зарегистрироваться</h1>
        <p className="text-center pb-3 mb-3">
          У вас уже есть учетная запись?{' '}
          <Link href={routes.auth.login} className="text-primary underline">
            Войти можно тут
          </Link>
        </p>
      </div>
      <Button variant="outline" asChild>
        <Link href={routes.user.me}>Profile</Link>
      </Button>
      <RegisterForm />
    </>
  );
};
