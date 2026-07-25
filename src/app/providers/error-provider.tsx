'use client';

import ErrorBoundary from '@/app/error-boundary';

export function ErrorProvider({ children }: { children: React.ReactNode }) {
  return <ErrorBoundary>{children}</ErrorBoundary>;
}
