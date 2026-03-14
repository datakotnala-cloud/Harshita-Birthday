import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const REASONS = [
  "Your smile makes every day brighter.",
  "You listen without judgment and love without conditions.",
  "You make our home feel like the safest place in the world.",
  "Your courage inspires me to be better.",
  "You laugh at my jokes even when they are terrible.",
  "You remember the little things that make me feel seen.",
  "Every adventure with you becomes my favorite story.",
  "The way you care for others reminds me of what love truly means."
];

export default function ReasonsDeck({ innerRef }) {
  const [index, setIndex] = useState(0);
  const reason = useMemo(() => REASONS[index % REASONS.length], [index]);

  function shuffle() {
    setIndex((prev) => {
      const next = Math.floor(Math.random() * REASONS.length);
      if (next === prev) return (prev + 1) % REASONS.length;
      return next;
    });
  }

  return (
    <section ref={innerRef} className="relative bg-gradient-to-br from-rose-50 via-white to-slate-50 text-gray-800 py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100/60 via-white/50 to-slate-100/60" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-pink-400 to-rose-400" />
            <p className="text-sm font-medium text-gray-600 tracking-wide uppercase">Shuffle & smile</p>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-rose-400 to-pink-400" />
          </div>
          <h3 className="font-serif text-4xl md:text-5xl text-gray-800">Reasons I love you</h3>
          <p className="mt-3 text-sm text-gray-600 max-w-2xl mx-auto">
            Tap the button to reveal a new love note — each one is a little reminder of why you are my favorite person.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-8">
          <motion.div
            key={reason}
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl rounded-3xl bg-white/80 backdrop-blur-sm border border-white/30 p-10 shadow-lg"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-full bg-rose-200/70 px-4 py-2 text-xs font-medium text-rose-700 shadow-sm">
              Shuffle card
            </div>
            <p className="text-lg md:text-xl leading-relaxed text-gray-700">“{reason}”</p>
          </motion.div>

          <button
            type="button"
            onClick={shuffle}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-8 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-rose-400/30 transition-all duration-300"
          >
            Shuffle reasons
            <span aria-hidden="true">✨</span>
          </button>
        </div>
      </div>
    </section>
  );
}
