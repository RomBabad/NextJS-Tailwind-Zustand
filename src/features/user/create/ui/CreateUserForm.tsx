'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useCreateUserMutation } from '@/entities/user';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/shadcn/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/shadcn/form';
import { Input } from '@/shared/ui/shadcn/input';
import { createUserDefault, CreateUserSchema } from '../model/schema';

export const CreateUserForm = () => {
  const { mutate, data, isPending } = useCreateUserMutation();

  const form = useForm<z.infer<typeof CreateUserSchema>>({
    resolver: zodResolver(CreateUserSchema),
    defaultValues: createUserDefault,
  });

  const {
    formState: { errors },
  } = form;

  const onSubmit = (values: z.infer<typeof CreateUserSchema>) => {
    mutate({ name: values.name, email: values.email });
  };

  return (
    <div className="">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="text-gray-600 font-normal">Имя</FormLabel>
                  <FormControl>
                    <Input {...field} className={cn(errors.name && 'border-red-800')} />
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

          <Button type="submit" className="w-full mt-8" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Добавить
          </Button>
        </form>
      </Form>
    </div>
  );
};
