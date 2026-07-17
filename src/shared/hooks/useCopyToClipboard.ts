import { useCallback, useState } from 'react';

type CopyStatus = 'idle' | 'success' | 'error';

export const useCopyToClipboard = (timeout = 1000) => {
  const [status, setStatus] = useState<CopyStatus>('idle');

  const copy = useCallback(
    async (text: any) => {
      if (!navigator?.clipboard) {
        setStatus('error');
        return false;
      }

      try {
        await navigator.clipboard.writeText(text);
        setStatus('success');

        setTimeout(() => setStatus('idle'), timeout);

        return true;
      } catch (err) {
        console.error(err);
        setStatus('error');
        return false;
      }
    },
    [timeout]
  );

  return {
    copy,
    status,
    isSuccess: status === 'success',
    isError: status === 'error',
  };
};
