import { useMemo } from 'react';

import { useMediaQuery } from '@/shared/hooks/useMediaQuery';

export interface Breakpoints {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

/**
 * Hook for common breakpoints
 */
export function useBreakpoint(): Breakpoints {
  const matches = useMediaQuery([
    '(max-width: 767px)',
    '(min-width: 768px) and (max-width: 1023px)',
    '(min-width: 1024px)',
  ]) as Record<string, boolean>;

  return useMemo(
    () => ({
      isMobile: matches['(max-width: 767px)'] ?? false,
      isTablet: matches['(min-width: 768px) and (max-width: 1023px)'] ?? false,
      isDesktop: matches['(min-width: 1024px)'] ?? false,
    }),
    [matches]
  );
}
