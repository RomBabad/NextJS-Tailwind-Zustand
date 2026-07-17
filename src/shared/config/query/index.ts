import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 минут (данные считаются свежими)
      gcTime: 1000 * 60 * 30, // 30 минут (хранение неактивных данных)
      refetchOnWindowFocus: false, // авто-обновление при ереключении вкладок
      retry: 0, // количество попыток ретрая
    },
    mutations: {
      retry: 0, // ретраи для мутаций
    },
  },
});
