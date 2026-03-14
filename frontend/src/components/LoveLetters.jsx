import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = [
  {
    id: 1,
    title: "The Day We Met",
    date: "March 14, 2018",
    preview: "I still remember the exact moment our eyes met...",
    content: `My Dearest Harshuu,

I still remember the exact moment our eyes met across that crowded room. There was something magical in that instant - a spark that told me you were going to change my life forever.

From that first conversation that lasted hours, to the way you laughed at my terrible jokes, I knew I had found someone special. You have this incredible ability to make everyone around you feel seen and valued.

Eight years later, that spark hasn't dimmed. It's grown into a beautiful flame that lights up my world every single day.

I love you more than words can express.

Forever yours,
Your Person`
  },
  {
    id: 2,
    title: "Through the Hard Times",
    date: "March 14, 2020",
    preview: "When the world seemed to fall apart...",
    content: `My Love,

When the world seemed to fall apart last year, you were my constant. Your strength, your optimism, your unwavering belief in us - these are the qualities that carried us through.

I remember the late-night talks, the shared fears, the moments of laughter that broke through the uncertainty. You taught me what true partnership means - not just in good times, but especially in the challenging ones.

Your resilience inspires me every day. Your kindness touches everyone you meet. Your love makes me want to be a better person.

Thank you for being my rock, my confidant, my everything.

With all my heart,
Your Person`
  },
  {
    id: 3,
    title: "Our Future Together",
    date: "March 14, 2024",
    preview: "Looking ahead to all the adventures we have yet to experience...",
    content: `My Beautiful Harshuu,

As I sit here thinking about our future, I am filled with excitement and peace. The life we're building together is more beautiful than I ever imagined.

I dream of:
- Waking up next to you for the rest of our days
- Building a home filled with love and laughter
- Traveling to places we've only talked about
- Growing old together, hand in hand
- Creating traditions that our future children will cherish

But most of all, I dream of continuing to love you more with each passing day.

You are my today and all of my tomorrows.

Eternally yours,
Your Person`
  },
  {
    id: 4,
    title: "What You Mean to Me",
    date: "March 14, 2025",
    preview: "Words cannot fully capture the depth of my feelings...",
    content: `My Everything,

Words cannot fully capture the depth of my feelings for you, but I'll try anyway.

You are:
- My sunrise and my sunset
- My calm in the storm
- My laughter and my tears
- My dreams and my reality
- My past, present, and future

You make ordinary moments extraordinary. You turn simple days into celebrations. You transform challenges into opportunities for growth.

Your smile lights up any room. Your touch sends electricity through my soul. Your voice is my favorite melody.

I am so grateful that of all the people in this world, I get to call you mine.

Infinitely yours,
Your Person`
  }
];

export default function LoveLetters({ innerRef }) {
  const [selectedLetter, setSelectedLetter] = useState(null);

  return (
    <section ref={innerRef} className="relative bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 text-gray-800 py-20 md:py-28 overflow-hidden">
      {/* Natural background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-12 left-12 w-32 h-32 bg-emerald-200/30 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-12 right-12 w-36 h-36 bg-teal-200/25 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-2/3 left-1/3 w-24 h-24 bg-cyan-200/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" />
            <p className="text-sm font-medium text-gray-600 tracking-wide uppercase">Love Letters</p>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-emerald-400" />
          </div>

          <h3 className="font-serif text-5xl md:text-6xl mb-6">
            <span className="text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text">Letters from My Heart</span>
          </h3>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Words written with love, preserved in time. Click on any letter to read the full message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {LETTERS.map((letter, index) => (
            <motion.div
              key={letter.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: Math.min(0.1, index * 0.05),
                ease: [0.22, 1, 0.36, 1]
              }}
              className="group cursor-pointer"
              onClick={() => setSelectedLetter(letter)}
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2 border border-white/50">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors">
                      {letter.title}
                    </h4>
                    <p className="text-sm text-emerald-600 font-medium">{letter.date}</p>
                  </div>
                  <div className="text-2xl opacity-60 group-hover:opacity-100 transition-opacity">
                    💌
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {letter.preview}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Click to read more</span>
                  <svg className="w-5 h-5 text-emerald-500 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for selected letter */}
      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedLetter(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Letter header */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-2xl mb-1">{selectedLetter.title}</h3>
                    <p className="text-emerald-100">{selectedLetter.date}</p>
                  </div>
                  <button
                    onClick={() => setSelectedLetter(null)}
                    className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Letter content */}
              <div className="p-8 max-h-96 overflow-y-auto">
                <div className="prose prose-gray max-w-none">
                  {selectedLetter.content.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Letter footer */}
              <div className="bg-gray-50 px-8 py-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Written with love 💕</span>
                  <span>Forever in my heart</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}