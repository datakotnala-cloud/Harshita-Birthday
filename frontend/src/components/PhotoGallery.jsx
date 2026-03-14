import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PHOTOS = [
  {
    id: 1,
    src: "/gallery/photo1.jpg",
    alt: "Our first date",
    caption: "Our first date - the beginning of everything",
    date: "2018"
  },
  {
    id: 2,
    src: "/gallery/photo2.jpg",
    alt: "Trip together",
    caption: "That amazing trip where we discovered our favorite spot",
    date: "2019"
  },
  {
    id: 3,
    src: "/gallery/photo3.jpg",
    alt: "Special moment",
    caption: "The day you made me the happiest person alive",
    date: "2020"
  },
  {
    id: 4,
    src: "/gallery/photo4.jpg",
    alt: "Celebration",
    caption: "Celebrating another year of us",
    date: "2021"
  },
  {
    id: 5,
    src: "/gallery/photo5.jpg",
    alt: "Adventure",
    caption: "Our latest adventure together",
    date: "2022"
  },
  {
    id: 6,
    src: "/gallery/photo6.jpg",
    alt: "Memory",
    caption: "A memory I'll cherish forever",
    date: "2023"
  }
];

export default function PhotoGallery({ innerRef }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section ref={innerRef} className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-violet-50 text-gray-800 py-20 md:py-28 overflow-hidden">
      {/* Natural background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-rose-200/30 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-200/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-violet-200/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }} />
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
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-rose-400 to-pink-400" />
            <p className="text-sm font-medium text-gray-600 tracking-wide uppercase">Our Memories</p>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-pink-400 to-rose-400" />
          </div>

          <h3 className="font-serif text-5xl md:text-6xl mb-6">
            <span className="text-transparent bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 bg-clip-text">Photo Gallery</span>
          </h3>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Every photo tells a story of our journey together. Click on any photo to see it up close.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: Math.min(0.1, index * 0.05),
                ease: [0.22, 1, 0.36, 1]
              }}
              className="group cursor-pointer"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml;base64,${btoa(`
                        <svg width="400" height="500" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="400" height="500" fill="#f3f4f6"/>
                          <circle cx="200" cy="180" r="40" fill="#e5e7eb"/>
                          <rect x="160" y="240" width="80" height="100" rx="8" fill="#e5e7eb"/>
                          <text x="200" y="380" text-anchor="middle" fill="#9ca3af" font-family="Arial" font-size="16">Add photo</text>
                          <text x="200" y="400" text-anchor="middle" fill="#9ca3af" font-family="Arial" font-size="14">${photo.date}</text>
                        </svg>
                      `)}`;
                    }}
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-medium mb-1">{photo.date}</p>
                  <p className="text-xs opacity-90">{photo.caption}</p>
                </div>

                <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for selected photo */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="w-full h-auto max-h-[70vh] object-contain"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml;base64,${btoa(`
                      <svg width="800" height="600" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="800" height="600" fill="#f9fafb"/>
                        <circle cx="400" cy="250" r="60" fill="#e5e7eb"/>
                        <rect x="340" y="340" width="120" height="150" rx="12" fill="#e5e7eb"/>
                        <text x="400" y="520" text-anchor="middle" fill="#6b7280" font-family="Arial" font-size="24">Add your photo here</text>
                        <text x="400" y="550" text-anchor="middle" fill="#9ca3af" font-family="Arial" font-size="18">${selectedPhoto.date}</text>
                      </svg>
                    `)}`;
                  }}
                />

                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 bg-white">
                <p className="text-sm text-gray-500 mb-2">{selectedPhoto.date}</p>
                <p className="text-lg text-gray-800">{selectedPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}