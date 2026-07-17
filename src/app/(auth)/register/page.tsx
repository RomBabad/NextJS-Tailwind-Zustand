import React from 'react';

import { serverMetadata } from '@/shared/config/seo';
import { RegisterWidget } from '@/widgets/auth/register';

export const metadata = serverMetadata({
  title: 'Регистрация',
  description: 'Страница регистрации',
});

export default function RegisterPage() {
  return <RegisterWidget />;
}
