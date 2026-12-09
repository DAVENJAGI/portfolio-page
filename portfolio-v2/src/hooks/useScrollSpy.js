import { useState, useEffect } from 'react';
import { NAV } from '../constants';

// FOCUSES ON HTH EXACT COMPONENT BIN VIEW WHEN SCROLLING
export function useScrollSpy() {
  const [active, setActive] = useState(NAV[0][0]);

  useEffect(() => {
    const ids = NAV.map(([id]) => id);
    const visible = new Map();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
          else visible.delete(e.target.id);
        });
        if (visible.size === 0) return;
        const top = [...visible.entries()].sort((a, b) => a[1] - b[1])[0][0];
        setActive(top);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return active;
}