import { useState, useCallback } from 'react';

export function useAsyncAction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const execute = useCallback(async <T = void>(fn: () => Promise<T>, onSuccess?: () => void): Promise<T | undefined> => {
    setLoading(true);
    setError('');
    try {
      const result = await fn();
      onSuccess?.();
      return result;
    } catch (e: any) {
      setError(e.message);
      return undefined;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, setError, execute };
}
