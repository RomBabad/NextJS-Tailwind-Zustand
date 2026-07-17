import { serverMetadata } from '@/shared/config/seo';
import { LoginWidget } from '@/widgets/auth/login';

export const metadata = serverMetadata({
  title: 'Авторизация',
  description: 'Страница авторизации',
});

export default function LogInPage() {
  return <LoginWidget />;
}
