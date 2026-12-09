import { useRef } from 'react';
import { useGridGlow } from '../hooks/useGridGlow';

export default function GridBackground() {
  const canvasRef = useRef(null);
  useGridGlow(canvasRef);
  return (
    <>
      <div className="grid-bg" aria-hidden="true" />
      <canvas ref={canvasRef} className="grid-glow" aria-hidden="true" />
    </>
  );
}
