import { motion } from "framer-motion";

const ITEMS = [
  {
    year: "2018",
    title: "Where it all started",
    desc: "Two souls, one beginning — and a thousand quiet promises.",
    photo: "/2018.jpeg",
  },
  {
    year: "2019",
    title: "Our first trip together",
    desc: "New places, old comfort — your hand in mine felt like home.",
    photo: "/2019.jpeg",
  },
  {
    year: "2020",
    title: "Growing stronger during tough times",
    desc: "When the world shook, we held on tighter — and learned how deep love can go.",
    photo: "/2020.jpeg",
  },
  {
    year: "2021",
    title: "The little moments that mattered",
    desc: "The small laughs, the small looks — the kind that build a lifetime.",
    photo: "/2021.jpeg",
  },
  {
    year: "2022",
    title: "Building dreams together",
    desc: "Not just plans — a shared future we could almost touch.",
    photo: "/2022.jpeg",
  },
  {
    year: "2023",
    title: "Supporting each other always",
    desc: "Even on hard days, we chose each other — again and again.",
    photo: "/2023.jpeg",
  },
  {
    year: "2024",
    title: "Falling deeper in love",
    desc: "Love didn’t fade — it softened, strengthened, and became even more sure.",
    photo: "/2024.jpeg",
  },
  {
    year: "2025",
    title: "Our forever journey continues",
    desc: "Still us. Still growing. Still choosing forever, one day at a time.",
    photo: "/2025.jpeg",
  }
];

const LANDSCAPE_YEARS = new Set(["2023", "2024"]);

const card =
  "glass rounded-3xl p-6 md:p-8 shadow-glow transition-all duration-500 hover:shadow-glowStrong hover:scale-[1.02] hover:-translate-y-1 border border-white/5";

export default function Timeline({ innerRef }) {
  return (
    <section ref={innerRef} className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-800 py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/60 via-indigo-100/50 to-purple-100/60 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-pink-400 to-violet-400" />
            <p className="text-sm font-medium text-gray-600 tracking-wide uppercase">Our Journey</p>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-violet-400 to-pink-400" />
          </div>
          
          <p className="text-sm text-gray-600 mb-2">A story written in years</p>
          <h3 className="font-serif text-5xl md:text-6xl">
            <span className="text-transparent bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text">8</span> Years Together
          </h3>
          
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="h-2 w-2 rounded-full bg-pink-400 animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-rose-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:gap-6">
          {ITEMS.map((it, i) => {
            const isRight = i % 2 === 1;
            const isLandscape = LANDSCAPE_YEARS.has(it.year);
            return (
              <motion.div
                key={it.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(0.12, i * 0.03),
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`md:flex ${isRight ? "md:justify-end" : "md:justify-start"}`}
              >
                <div className={`relative ${card} md:w-[75%]`}>
                  <div className="absolute inset-0 rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute -top-12 -left-12 h-48 w-48 rounded-full bg-pink-500/15 blur-3xl" />
                    <div className="absolute -bottom-12 -right-12 h-52 w-52 rounded-full bg-violet-500/12 blur-3xl" />
                  </div>

                  <div className="flex items-baseline gap-4 mb-4">
                    <div className="font-serif text-3xl text-blue-600">{it.year}</div>
                    <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent" />
                    <div className="text-xs text-gray-500 font-medium tracking-wide uppercase">
                      {it.year - 2018} year{it.year - 2018 !== 1 ? "s" : ""} in
                    </div>
                  </div>
                  
                  <h4 className="text-xl md:text-2xl font-medium mb-3 text-gray-800">{it.title}</h4>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    {it.desc}
                  </p>

                  {it.photo ? (
                    <motion.div
                      className="mt-6 overflow-hidden rounded-2xl border border-white/30 shadow-lg bg-white/40"
                      style={{ rotate: `${((i % 5) - 2) * 2}deg` }}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div
                        className={
                          isLandscape
                            ? "relative w-full aspect-video"
                            : "relative mx-auto w-48 sm:w-60 md:w-72 aspect-[3/4]"
                        }
                      >
                        <img
                          src={it.photo}
                          alt={`Memory from ${it.year}`}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>
                      <div className="bg-white/80 px-4 py-3 text-xs text-gray-600">
                        A moment from {it.year}
                      </div>
                    </motion.div>
                  ) : null}

                  {/* Decorative elements */}
                  <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-blue-400/40" />
                  <div className="absolute bottom-6 left-6 w-1.5 h-1.5 rounded-full bg-indigo-400/40" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

