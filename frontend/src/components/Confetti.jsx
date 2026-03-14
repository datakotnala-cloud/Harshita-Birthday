import { useEffect, useMemo, useRef } from "react";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

export default function Confetti({ run, durationMs = 1600, onDone }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    if (!run || reducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.max(1, window.devicePixelRatio || 1);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const pieces = Array.from({ length: 150 }, () => ({
      x: rand(0, window.innerWidth),
      y: rand(-window.innerHeight * 0.3, 0),
      vx: rand(-2.5, 2.5),
      vy: rand(2, 6),
      size: rand(4, 8),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.2, 0.2),
      hue: rand(0, 360), // Full spectrum for variety
      alpha: rand(0.75, 1)
    }));

    startRef.current = performance.now();

    const tick = (t) => {
      const elapsed = t - startRef.current;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.rot += p.vr;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha * (1 - elapsed / durationMs));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = `hsl(${p.hue} 60% 80%)`;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
        ctx.restore();
      }

      if (elapsed < durationMs) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        onDone?.();
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
      onDone?.();
    };
  }, [run, durationMs, onDone, reducedMotion]);

  if (!run || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}

