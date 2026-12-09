import { useMemo } from 'react';
import { useResource } from './useResource';
import { sampleActivity } from '../utils/sampleActivity';

export function useActivity() {
  const { data, loading, error } = useResource('activity');
  const result = useMemo(() => {
    if (!data) return null;
    return data.source === 'sample' ? { ...data, days: sampleActivity() } : data;
  }, [data]);
  return { data: result, loading, error };
}
