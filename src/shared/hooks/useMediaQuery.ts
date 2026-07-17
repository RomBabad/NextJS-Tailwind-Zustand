import { useEffect, useMemo, useState } from 'react';

type MediaQueryResult<T extends string[]> = {
  [K in T[number]]: boolean;
};

export interface Breakpoints {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

/**
 * Hook for tracking media queries (single or multiple)
 */
export function useMediaQuery<T extends string[]>(queries: string | [...T]): boolean | MediaQueryResult<T> {
  const isSingle = typeof queries === 'string';
  const queryArray = useMemo(() => (isSingle ? [queries] : [...queries]), [isSingle, queries]);

  const getMatches = (): boolean[] => {
    if (typeof window === 'undefined') return queryArray.map(() => false);
    return queryArray.map((query) => window.matchMedia(query).matches);
  };

  const [matches, setMatches] = useState<boolean[]>(getMatches);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQueryLists = queryArray.map((query) => window.matchMedia(query));

    const handleChange = () => {
      const newMatches = mediaQueryLists.map((mql) => mql.matches);
      setMatches((prev) => {
        if (prev.every((val, i) => val === newMatches[i])) return prev;
        return newMatches;
      });
    };

    handleChange();

    mediaQueryLists.forEach((mql) => mql.addEventListener('change', handleChange));

    return () => {
      mediaQueryLists.forEach((mql) => mql.removeEventListener('change', handleChange));
    };
  }, [queryArray]);

  if (isSingle) return matches[0];

  return queryArray.reduce((acc, query, index) => {
    acc[query as T[number]] = matches[index];
    return acc;
  }, {} as MediaQueryResult<T>);
}
