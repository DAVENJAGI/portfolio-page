import { useState } from 'react';

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setError(null);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Copy failed:', err);
      setError(err.message);
    }
  };
  return { copied, error, copy };
}
