'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { useEffect } from 'react';

import ErrorBoundary from '@/app/error-boundary';
import { setupApiInterceptors } from '@/shared/api';
import { queryClient } from '@/shared/config/query';

export function Providers({ children }: { children: React.ReactNode }) {
  // Функция перед запросами
  useEffect(() => {
    setupApiInterceptors();
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
