'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/shadcn/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/shadcn/form';
import { Input } from '@/shared/ui/shadcn/input';
import { registerDefault, RegisterSchema } from '../model/schema';
import { useRegister } from '../model/useRegister';

export const RegisterForm = () => {
  const { registerMutate, isPending } = useRegister();

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: registerDefault,
  });

  const {
    formState: { errors },
  } = form;

  const onSubmit = async (values: z.infer<typeof RegisterSchema>) => {
    await registerMutate(values.firstname, values.email, values.password);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="flex gap-4">
          <FormField
            control={form.control}
            name="firstname"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="text-gray-600 font-normal">Имя</FormLabel>
                <FormControl>
                  <Input {...field} className={cn(errors.firstname && 'border-red-800')} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="text-gray-600 font-normal">E-mail</FormLabel>
                <FormControl>
                  <Input {...field} className={cn(errors.email && 'border-red-800')} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="mt-4">
              <FormLabel className="text-gray-600 font-normal">Пароль</FormLabel>
              <FormControl>
                <Input {...field} type="password" className={cn(errors.password && 'border-red-800')} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem className="mt-4">
              <FormLabel className="text-gray-600 font-normal">Подтвердите пароль</FormLabel>
              <FormControl>
                <Input {...field} type="password" className={cn(errors.confirmPassword && 'border-red-800')} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full mt-8" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Зарегистрироваться
        </Button>
      </form>
    </Form>
  );
};
