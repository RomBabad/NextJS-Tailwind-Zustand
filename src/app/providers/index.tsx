'use client';

import { ApiProvider } from './api-provider';
import { ErrorProvider } from './error-provider';
import { QueryProvider } from './query-provider';
import { ThemeProvider } from './theme-provider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ErrorProvider>
      <QueryProvider>
        <ThemeProvider>
          <ApiProvider>{children}</ApiProvider>
        </ThemeProvider>
      </QueryProvider>
    </ErrorProvider>
  );
}
