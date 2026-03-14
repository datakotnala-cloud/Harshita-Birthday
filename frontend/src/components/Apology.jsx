import { motion } from "framer-motion";

export default function Apology({ innerRef }) {
  return (
    <section
      ref={innerRef}
      className="relative bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 text-gray-800 py-20 md:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100/60 via-gray-100/50 to-zinc-100/60 opacity-70" />
      <div className="absolute -top-28 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-rose-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-3xl p-8 md:p-12 shadow-glowStrong border border-white/10"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-slate-400 to-gray-400" />
            <p className="text-sm font-medium text-gray-600 tracking-wide uppercase">From My Heart</p>
          </div>
          
          <h3 className="font-serif text-5xl md:text-6xl mb-8">
            I&apos;m <span className="text-transparent bg-gradient-to-r from-slate-500 to-gray-500 bg-clip-text">sorry</span>.
          </h3>

          <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8" />

          <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-8">
            Harshuu, I'm sorry for the times I wasn't there the way you deserved when you needed
            comfort, patience, and presence, and I gave you silence, distance, or half hearted
            attention. I won't hide behind excuses or pretend it didn't hurt. You've loved me with
            a steadiness that feels rare in this world, and I never want my mistakes to make you
            feel alone while standing beside me. I'm choosing to grow quietly, consistently, and
            with real effort so my love shows up as actions you can trust. Thank you for staying,
            for believing in us, and for being the kind of light that turns ordinary days into
            something worth remembering. I love you deeply and I'm here, fully, for you.
          </p>

          <div className="flex items-center justify-between gap-4 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-500">With love, always.</div>
            <div className="text-sm text-pink-600 font-medium">— Ankit Kotnala</div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-8 right-8 w-3 h-3 rounded-full bg-pink-200/50" />
          <div className="absolute bottom-8 left-8 w-2 h-2 rounded-full bg-violet-200/50" />
        </motion.div>
      </div>
    </section>
  );
}

