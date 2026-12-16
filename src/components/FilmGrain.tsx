import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function FilmGrain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 160;
    canvas.width = size;
    canvas.height = size;

    const drawNoise = () => {
      const imageData = ctx.createImageData(size, size);
      const buffer = new Uint32Array(imageData.data.buffer);
      for (let i = 0; i < buffer.length; i += 1) {
        const lum = (Math.random() * 255) | 0;
        const alpha = 20;
        buffer[i] = (alpha << 24) | (lum << 16) | (lum << 8) | lum;
      }
      ctx.putImageData(imageData, 0, 0);
    };

    drawNoise();

    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = 0;
    const render = (time: number) => {
      if (!document.hidden && time - lastTime > 85) {
        drawNoise();
        lastTime = time;
      }
      if (!document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handleVisibility = () => {
      window.cancelAnimationFrame(rafId);
      if (!document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    if (!document.hidden) {
      rafId = window.requestAnimationFrame(render);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100dvh',
        pointerEvents: 'none',
        zIndex: 'var(--z-grain)' as unknown as number,
        opacity: 0.28,
        mixBlendMode: 'overlay',
        imageRendering: 'pixelated',
      }}
    />
  );
}
