import { z } from 'zod';

export const LoginSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'Поле «E-mail» обязательно для заполнения' })
    .email('«E-mail» указан некорректно'),
  password: z.string().min(1, { message: 'Поле «Пароль» обязательно для заполнения' }),
});

export const loginDefault = {
  email: '',
  password: '',
};
