import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

function useReducedMotion() {
  return useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);
}

function HeartsCanvas() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    let raf = 0;

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const hearts = Array.from({ length: 32 }, () => ({
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + Math.random() * window.innerHeight * 0.4,
      vy: 0.12 + Math.random() * 0.28,
      vx: -0.08 + Math.random() * 0.16,
      s: 8 + Math.random() * 18,
      a: 0.12 + Math.random() * 0.28,
      hue: 320 + Math.random() * 60,
      wobble: Math.random() * 1000,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02
    }));

    const drawHeart = (x, y, size, rotation) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      ctx.bezierCurveTo(
        -size / 2,
        (size + topCurveHeight) / 2,
        0,
        (size + topCurveHeight) / 2,
        0,
        size
      );
      ctx.bezierCurveTo(
        0,
        (size + topCurveHeight) / 2,
        size / 2,
        (size + topCurveHeight) / 2,
        size / 2,
        topCurveHeight
      );
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const h of hearts) {
        h.wobble += 0.006;
        h.rotation += h.rotationSpeed;
        h.x += h.vx + Math.sin(h.wobble) * 0.12;
        h.y -= h.vy;
        if (h.y < -80) {
          h.y = window.innerHeight + 80;
          h.x = Math.random() * window.innerWidth;
          h.rotation = Math.random() * Math.PI * 2;
        }
        ctx.globalAlpha = h.a;
        ctx.fillStyle = `hsl(${h.hue} 75% 70%)`;
        drawHeart(h.x, h.y, h.s, h.rotation);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;
  return <canvas ref={ref} className="absolute inset-0 pointer-events-none opacity-75" />;
}

export default function Hero({ user, onScrollToTimeline, musicPlaying, musicBlocked, hasSong, onToggleMusic }) {
  const [revealed, setRevealed] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 650);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-violet-50 text-gray-800">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100/60 via-pink-100/50 to-violet-100/60" />
      <HeartsCanvas />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/60" />

      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: revealed ? 0 : 1 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-20 bg-white pointer-events-none"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 pb-20 pt-24 md:flex-row md:items-start md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 28 }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full md:w-[56%]"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400" />
            <p className="text-sm font-medium text-gray-600 tracking-wide uppercase">Meri jaan ka tota</p>
          </div>
          
          <p className="text-sm text-gray-600">
            Welcome, <span className="text-gray-800 font-medium">{user?.displayName || "Harshuu"}</span>
          </p>
          
          <h2 className="font-serif text-5xl leading-tight md:text-7xl mb-6">
            A cinematic <span className="text-transparent bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 bg-clip-text">love letter</span>
          </h2>
          
          <p className="text-lg leading-relaxed text-gray-700 md:text-xl max-w-2xl">
            The way you make a room shimmer with little lights is the same way you've made my whole
            world glow quietly, constantly, beautifully.{" "}
            <span className="text-gray-800 font-medium">I love you, Harshuu.</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleMusic}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-rose-500/30 transition"
            >
              <span className="text-xl">♪</span>
              {musicPlaying ? "Pause song" : "Play song"}
            </button>

            <button
              type="button"
              onClick={onScrollToTimeline}
              className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-6 py-3 text-sm font-semibold text-gray-800 shadow-md hover:bg-white transition"
            >
              Our 8 years
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          </div>

          {musicBlocked ? (
            <div className="mt-6 rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700 max-w-md">
              Autoplay was blocked by your browser. Tap the song button to start the song.
            </div>
          ) : null}

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 0.95, y: revealed ? 0 : 18 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full md:w-[44%]"
        >
          <div className="glass relative overflow-hidden rounded-3xl p-3 shadow-2xl border border-white/10">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-rose-100/50 via-pink-100/40 to-violet-100/50">
              {!imgError ? (
                <motion.img
                  src="/girlfriend.jpeg"
                  alt="Harshuu"
                  onError={() => setImgError(true)}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1.12 }}
                  transition={{ duration: 14, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <div className="text-center px-8">
                    <div className="text-6xl mb-4">💕</div>
                    <p className="font-serif text-2xl text-white/90">Add your photo</p>
                    <p className="mt-3 text-sm text-white/70 leading-relaxed">
                      Replace <span className="text-white/80 font-mono">frontend/public/girlfriend.jpeg</span> with your special photo
                    </p>
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-20 top-12 h-48 w-48 rounded-full bg-rose-200/30 blur-3xl animate-pulse" />
                <div className="absolute -right-16 bottom-16 h-52 w-52 rounded-full bg-pink-200/25 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-32 w-32 rounded-full bg-violet-200/20 blur-2xl animate-pulse" style={{ animationDelay: '4s' }} />
              </div>
            </div>
            
            {/* Decorative corner elements */}
            <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-rose-400/60 shadow-lg" />
            <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-pink-400/60 shadow-lg" />
            <div className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-violet-400/60 shadow-lg" />
            <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-rose-400/60 shadow-lg" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

