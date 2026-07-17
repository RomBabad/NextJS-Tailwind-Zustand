import { useRef, useState } from 'react';

export const useDurationTracker = () => {
  const startRef = useRef<number>(0);
  const [avg, setAvg] = useState(20000);
  const countRef = useRef(0);

  const start = () => {
    startRef.current = performance.now();
  };

  const stop = () => {
    const duration = performance.now() - startRef.current;
    countRef.current += 1;
    setAvg((prev) => (prev * (countRef.current - 1) + duration) / countRef.current);
    return duration;
  };

  return { avg, startRef, start, stop };
};
