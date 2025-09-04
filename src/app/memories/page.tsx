"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Memories() {
  const photos = [
    { src: "/nell.jpg", alt: "Kenangan 1", desc: "🤍🤍🤍" },
    { src: "/pek.jpg", alt: "Kenangan 2", desc: "🤍🤍🤍" },
    { src: "/n.jpg", alt: "Kenangan 3", desc: "🤍🤍🤍" },
  ];

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const open = (idx: number) => setSelectedIndex(idx);
  const close = () => setSelectedIndex(null);

  const handlePrev = () => {
    setSelectedIndex((s) =>
      s === null ? null : (s - 1 + photos.length) % photos.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((s) => (s === null ? null : (s + 1) % photos.length));
  };

  // keyboard support
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (selectedIndex === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  // swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || selectedIndex === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 50) handlePrev();
    if (dx < -50) handleNext();
    touchStartX.current = null;
  };

  return (
    <motion.section
      className="text-center p-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-4xl font-bold text-blue-700">Memories</h1>
      <p className="mt-2 text-gray-600 text-lg">
        Klik fotoonyaa yaaa
      </p>

      {/* grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((p, i) => (
          <button
            key={i}
            onClick={() => open(i)}
            className="group bg-blue-100 rounded-2xl shadow-md overflow-hidden focus:outline-none hover:shadow-xl transition transform hover:-translate-y-1"
            type="button"
          >
            <div className="relative w-full h-80 sm:h-96 lg:h-[500px]">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover rounded-xl"
              />
            </div>
            <div className="p-3 text-left">
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* modal / lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={close}
        >
          {/* overlay */}
          <div className="absolute inset-0 bg-black/70" />

          {/* content */}
          <motion.div
            className="relative z-10 max-w-3xl w-full mx-4 sm:mx-6"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="dialog"
            aria-modal="true"
          >
            {/* big photo proporsional */}
            <div className="w-full relative">
              <div className="relative w-full h-96 sm:h-[500px]">
                <Image
                  src={photos[selectedIndex].src}
                  alt={photos[selectedIndex].alt}
                  fill
                  className="object-contain rounded-md"
                />
              </div>
            </div>

            {/* controls */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-sm text-white/90">{photos[selectedIndex].desc}</p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous"
                  className="bg-white/90 text-gray-800 p-2 rounded-full shadow hover:bg-white"
                >
                  ◀
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next"
                  className="bg-white/90 text-gray-800 p-2 rounded-full shadow hover:bg-white"
                >
                  ▶
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="ml-2 bg-white/90 text-gray-800 px-3 py-1 rounded-lg shadow hover:bg-white"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* thumbnails */}
            <div className="mt-4 flex gap-3 overflow-x-auto py-2">
              {photos.map((t, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 ${
                    idx === selectedIndex ? "border-blue-400" : "border-transparent"
                  }`}
                >
                  <div className="relative w-full h-full">
                    <Image src={t.src} alt={t.alt} fill className="object-cover" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </motion.section>
  );
}
