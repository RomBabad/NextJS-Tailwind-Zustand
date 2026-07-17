import Link from 'next/link';

import { LoginForm } from '@/features/auth/login';
import { PATHS } from '@/shared/config/route';

export const LoginWidget = () => {
  return (
    <>
      <div>
        <h1 className="text-3xl font-bold text-center mb-3 md:text-5xl">Авторизация</h1>
        <p className="text-center pb-3 mb-3">
          Если у вас нет учетной записи{' '}
          <Link href={PATHS.AUTH.REGISTER} className="text-primary underline">
            зарегистрируйтесь тут
          </Link>
        </p>
      </div>
      <LoginForm />
    </>
  );
};
