import { useState, useEffect } from 'react';
import { api } from '../services/api';

// SELECTS THE DATA FROM THE PORFOLIO.JSON TO USE
export function useResource(select) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const body = await api.get('/portfolio');
        if (!(select in body)) throw new Error(`No "${select}" section in portfolio.json`);
        if (live) setData(body[select]);
      } catch (err) {
        console.error(`Failed to load ${select}:`, err);
        if (live) setError(err.message);
      } finally {
        if (live) setLoading(false);
      }
    })();
    return () => { live = false; };
  }, [select]);

  return { data, loading, error };
}
