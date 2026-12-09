import { useEffect, useCallback, useState } from 'react';

// TOGGLES DARK AND LIGHT THEME
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light');
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(current => {
      const next = current === 'dark' ? 'light' : 'dark';

      try {
        localStorage.setItem('theme', next);
      } catch {}

      return next;
    });
  }, []);

  return { theme, toggleTheme };
}