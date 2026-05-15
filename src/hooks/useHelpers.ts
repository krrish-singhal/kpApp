import * as React from 'react';
import { useCallback } from 'react';

export const useDebounce = (callback: (...args: any[]) => void, delay: number = 500) => {
  let timeoutId: NodeJS.Timeout;

  return useCallback(
    (...args: any[]) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );
};

export const useThrottle = (callback: (...args: any[]) => void, delay: number = 500) => {
  let lastCall = 0;

  return useCallback(
    (...args: any[]) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        callback(...args);
      }
    },
    [callback, delay]
  );
};

export const useAsync = <T>(asyncFunction: () => Promise<T>, immediate = true) => {
  const [status, setStatus] = React.useState('idle');
  const [data, setData] = React.useState<T | null>(null);
  const [error, setError] = React.useState<unknown>(null);

  const execute = React.useCallback(async () => {
    setStatus('pending');
    setData(null);
    setError(null);
    try {
      const response = await asyncFunction();
      setData(response);
      setStatus('success');
      return response;
    } catch (error) {
      setError(error);
      setStatus('error');
    }
  }, [asyncFunction]);

  React.useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { execute, status, data, error };
};
