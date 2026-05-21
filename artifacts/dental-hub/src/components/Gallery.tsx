import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const images = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=900&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=900&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffbb175d3fc?w=1200&h=800&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1588776814546-1ffbb175d3fc?w=800&h=400&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1200&h=800&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=400&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1200&h=800&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=400&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=800&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=1200&h=800&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&h=400&fit=crop&q=80",
  },
];

const sizes = ["row-span-2", "", "", "col-span-2", "", ""];

function Lightbox({
  index,
  tiles,
  onClose,
  onPrev,
  onNext,
}: {
  index: number;
  tiles: string[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
      data-testid="lightbox-backdrop"
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        data-testid="button-lightbox-close"
      >
        <X size={20} />
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-sm font-medium tabular-nums">
        {index + 1} / {images.length}
      </div>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        data-testid="button-lightbox-prev"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        data-testid="button-lightbox-next"
      >
        <ChevronRight size={24} />
      </button>

      {/* Image */}
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-5xl w-full max-h-[80vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[index].src}
          alt={tiles[index]}
          className="rounded-2xl object-contain max-h-[72vh] w-auto max-w-full shadow-2xl"
          draggable={false}
        />
        {/* Caption */}
        <div className="mt-4 text-center">
          <span className="text-white/80 text-sm font-medium"
            style={{ fontFamily: "'Manrope', sans-serif" }}>
            {tiles[index]}
          </span>
          <div className="mt-1 h-0.5 w-8 bg-[#D4AF7F] mx-auto rounded-full" />
        </div>
      </motion.div>

      {/* Dot strip */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); }}
            data-testid={`button-lightbox-dot-${i}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-[#D4AF7F]" : "w-1.5 bg-white/30"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const { t } = useLanguage();
  const g = t.gallery;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => setLightboxIndex((i) => i !== null ? (i - 1 + images.length) % images.length : null), []);
  const nextImage = useCallback(() => setLightboxIndex((i) => i !== null ? (i + 1) % images.length : null), []);

  return (
    <section id="gallery" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/8 px-4 py-1.5 mb-4">
            <span className="text-[#D4AF7F] text-sm font-semibold">{g.badge}</span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            {g.h2a}
            <br />
            {g.h2b}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">{g.sub}</p>
          <p className="mt-2 text-slate-400 text-sm">
            {t.lang === "ar" ? "انقر على أي صورة لعرضها بالحجم الكامل" : "Click any image to view full size"}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px]">
          {g.tiles.map((label, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer text-left ${sizes[i]}`}
              onClick={() => setLightboxIndex(i)}
              data-testid={`tile-gallery-${i}`}
            >
              {/* Real photo */}
              <img
                src={images[i].thumb}
                alt={label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Permanent bottom gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/10 to-transparent" />

              {/* Gold top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#D4AF7F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Zoom icon on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                  <ZoomIn size={20} className="text-white" />
                </div>
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span
                  className="text-white font-semibold text-sm tracking-wide drop-shadow-md"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  {label}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            index={lightboxIndex}
            tiles={g.tiles}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
