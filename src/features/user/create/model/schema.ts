import { z } from 'zod';

export const CreateUserSchema = z.object({
  name: z.string().min(1, { message: 'Поле «Имя» обязательно для заполнения' }),
  email: z
    .string()
    .min(1, { message: 'Поле «E-mail» обязательно для заполнения' })
    .email('«E-mail» указан некорректно'),
});

export const createUserDefault = {
  name: '',
  email: '',
};
