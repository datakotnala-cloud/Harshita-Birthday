import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GIFTS = [
  {
    id: 1,
    name: "A Promise Ring",
    icon: "💍",
    description: "A symbol of my eternal commitment to you",
    message: "This ring represents my promise to love you forever, through every season of life."
  },
  {
    id: 2,
    name: "Dream Vacation",
    icon: "✈️",
    description: "Your dream destination awaits",
    message: "Let's create memories in the place you've always wanted to visit. Your happiness is my destination."
  },
  {
    id: 3,
    name: "Star Named After You",
    icon: "⭐",
    description: "A star in the sky, forever yours",
    message: "Just like the stars light up the night sky, you light up my world. This star now carries your name eternally."
  },
  {
    id: 4,
    name: "Personal Library",
    icon: "📚",
    description: "A collection of books that tell our story",
    message: "Each book represents a chapter of our love story. May our story continue to be written for many more chapters."
  },
  {
    id: 5,
    name: "Garden of Dreams",
    icon: "🌸",
    description: "A garden where our dreams grow",
    message: "Like flowers in spring, may all your dreams blossom and flourish. I'll be here to nurture them with you."
  },
  {
    id: 6,
    name: "Time Capsule",
    icon: "⏳",
    description: "Memories preserved for the future",
    message: "Our love story, captured in time. To be opened on our 50th anniversary, filled with love that only grows stronger."
  }
];

export default function VirtualGift({ innerRef }) {
  const [selectedGift, setSelectedGift] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [unwrappedGifts, setUnwrappedGifts] = useState(new Set());

  const unwrapGift = (gift) => {
    setSelectedGift(gift);
    setUnwrappedGifts(prev => new Set([...prev, gift.id]));
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <section ref={innerRef} className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 text-gray-800 py-20 md:py-28 overflow-hidden">
      {/* Natural background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-40 h-40 bg-amber-200/30 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-36 h-36 bg-orange-200/25 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/4 w-28 h-28 bg-yellow-200/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      {/* Confetti effect */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-40"
          >
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: -10,
                  rotate: 0,
                  scale: 0
                }}
                animate={{
                  y: window.innerHeight + 10,
                  rotate: 360,
                  scale: 1
                }}
                transition={{
                  duration: 3,
                  delay: Math.random() * 2,
                  ease: "easeOut"
                }}
                className="absolute w-3 h-3 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-amber-400 to-orange-400" />
            <p className="text-sm font-medium text-gray-600 tracking-wide uppercase">Virtual Gifts</p>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-orange-400 to-amber-400" />
          </div>

          <h3 className="font-serif text-5xl md:text-6xl mb-6">
            <span className="text-transparent bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 bg-clip-text">Gifts from My Heart</span>
          </h3>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Each gift represents a piece of my love for you. Click on any gift to unwrap it and discover the surprise inside.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {GIFTS.map((gift, index) => (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: Math.min(0.1, index * 0.05),
                ease: [0.22, 1, 0.36, 1]
              }}
              className="group cursor-pointer"
              onClick={() => unwrapGift(gift)}
            >
              <div className={`relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2 border border-white/50 ${
                unwrappedGifts.has(gift.id) ? 'ring-2 ring-amber-400' : ''
              }`}>
                {/* Gift box */}
                <div className="text-center mb-4">
                  <div className={`text-6xl mb-4 transition-transform duration-300 ${
                    unwrappedGifts.has(gift.id) ? 'scale-110' : 'group-hover:scale-110'
                  }`}>
                    {unwrappedGifts.has(gift.id) ? gift.icon : '🎁'}
                  </div>

                  {unwrappedGifts.has(gift.id) ? (
                    <div className="space-y-2">
                      <h4 className="font-serif text-xl text-gray-800">{gift.name}</h4>
                      <p className="text-sm text-amber-600 font-medium">{gift.description}</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4 mx-auto"></div>
                    </div>
                  )}
                </div>

                {/* Ribbon effect */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-60"></div>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-16 bg-gradient-to-b from-pink-400 to-purple-400 rounded-full opacity-60"></div>

                {/* Corner decorations */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-amber-400 rounded-tl opacity-60"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-amber-400 rounded-tr opacity-60"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-amber-400 rounded-bl opacity-60"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-amber-400 rounded-br opacity-60"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gift message display */}
        <AnimatePresence>
          {selectedGift && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-12 bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50 max-w-2xl mx-auto"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">{selectedGift.icon}</div>
                <h3 className="font-serif text-2xl text-gray-800 mb-2">{selectedGift.name}</h3>
                <p className="text-amber-600 font-medium mb-4">{selectedGift.description}</p>
                <p className="text-gray-700 leading-relaxed text-lg italic">
                  "{selectedGift.message}"
                </p>
                <div className="mt-6 text-2xl">💝</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500">
            🎁 Each gift is wrapped with love and waiting to be discovered
          </p>
        </motion.div>
      </div>
    </section>
  );
}