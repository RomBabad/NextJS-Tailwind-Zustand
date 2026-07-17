import { z } from 'zod';

export const RegisterSchema = z
  .object({
    firstname: z.string().min(1, { message: 'Поле «Имя» обязательно для заполнения' }),
    email: z
      .string()
      .min(1, { message: 'Поле «E-mail» обязательно для заполнения' })
      .email('«E-mail» указан некорректно'),
    password: z
      .string()
      .min(1, { message: 'Поле «Пароль» обязательно для заполнения' })
      .min(6, { message: 'Пароль должен состоять минимум из 6 символов' })
      .max(25, { message: 'Пароль не должен превышать 25 символов' }),
    confirmPassword: z.string().min(1, { message: 'Поле «Подтвердите пароль» обязательно для заполнения' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Указанные пароли не совпадают',
    path: ['confirmPassword'],
  });

export const registerDefault = {
  firstname: '',
  email: '',
  password: '',
  confirmPassword: '',
};
