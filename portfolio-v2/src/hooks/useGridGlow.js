import { useEffect } from 'react';

export const CELL = 40; S

// LIGHTS GRID NEWAR NEAR THE POINTER.
export function useGridGlow(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = canvas.getContext('2d');
    const lit = new Map();
    let raf = 0, w = 0, h = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = document.documentElement.clientWidth;
      h = document.documentElement.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      const acc = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim();
      ctx.fillStyle = acc;
      ctx.strokeStyle = acc;
      for (const [k, v] of lit) {
        const [cx, cy] = k.split(',').map(Number);
        ctx.globalAlpha = v * 0.16;
        ctx.fillRect(cx * CELL + 1, cy * CELL + 1, CELL - 1, CELL - 1);
        ctx.globalAlpha = v * 0.7;
        ctx.strokeRect(cx * CELL + 0.5, cy * CELL + 0.5, CELL, CELL);
        const next = v * 0.93;
        if (next < 0.02) lit.delete(k); else lit.set(k, next);
      }
      raf = lit.size ? requestAnimationFrame(frame) : 0;
    };

    const move = (e) => {
      const cx = Math.floor(e.clientX / CELL), cy = Math.floor(e.clientY / CELL);
      for (let dx = -2; dx <= 2; dx++) {
        for (let dy = -2; dy <= 2; dy++) {
          const d = Math.hypot(dx, dy);
          if (d > 2.5) continue;
          const k = `${cx + dx},${cy + dy}`;
          lit.set(k, Math.max(lit.get(k) || 0, 1 - d / 3));
        }
      }
      if (!raf) raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, [canvasRef]);
}
