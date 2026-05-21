import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Reviews() {
  const { t } = useLanguage();
  const r = t.reviews;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setCurrent(0);
  }, [t]);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setCurrent((c) => (c + 1) % r.items.length);
      }, 4500);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, r.items.length]);

  const prev = () => setCurrent((c) => (c - 1 + r.items.length) % r.items.length);
  const next = () => setCurrent((c) => (c + 1) % r.items.length);

  const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/8 px-4 py-1.5 mb-4">
            <span className="text-[#D4AF7F] text-sm font-semibold">{r.badge}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            {r.h2}
          </h2>
          <div className="flex items-center justify-center gap-1 mt-5">
            {[...Array(5)].map((_, i) => <span key={i} className="text-[#D4AF7F] text-xl">★</span>)}
            <span className="ml-2 text-slate-500 text-sm">{r.ratingLine}</span>
          </div>
        </motion.div>

        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative bg-[#F8FAFC] rounded-3xl border border-[#E2E8F0] p-8 md:p-12 shadow-sm min-h-[280px] overflow-hidden">
            <Quote size={64} className="absolute top-6 right-8 text-[#D4AF7F]/10" />
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => <span key={i} className="text-[#D4AF7F]">★</span>)}
            </div>
            <motion.p
              key={`review-${current}-${t.lang}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-xl text-[#1E293B] leading-relaxed italic mb-8"
            >
              "{r.items[current].review}"
            </motion.p>
            <motion.div
              key={`author-${current}-${t.lang}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-full bg-[#0F172A] flex items-center justify-center text-[#D4AF7F] font-bold text-sm shrink-0" style={{ fontFamily: "'Manrope', sans-serif" }}>
                {getInitials(r.items[current].name)}
              </div>
              <div>
                <div className="font-bold text-[#0F172A]" style={{ fontFamily: "'Manrope', sans-serif" }}>{r.items[current].name}</div>
                <div className="text-sm text-slate-400">{r.items[current].location}</div>
              </div>
            </motion.div>
          </div>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {r.items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  data-testid={`button-review-dot-${i}`}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-[#D4AF7F]" : "w-2 bg-[#E2E8F0]"}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={prev} data-testid="button-review-prev" className="h-10 w-10 rounded-full border border-[#E2E8F0] bg-white flex items-center justify-center text-[#0F172A] hover:border-[#D4AF7F] hover:text-[#D4AF7F] transition-all duration-200">
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} data-testid="button-review-next" className="h-10 w-10 rounded-full border border-[#E2E8F0] bg-white flex items-center justify-center text-[#0F172A] hover:border-[#D4AF7F] hover:text-[#D4AF7F] transition-all duration-200">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
