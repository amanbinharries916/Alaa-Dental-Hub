import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const gradients = [
  "from-[#D4AF7F]/40 via-[#c29b6b]/20 to-[#F8FAFC]",
  "from-[#0F172A] via-[#1E293B] to-[#0F172A]",
  "from-[#1E293B] via-[#0F172A] to-[#1a2540]",
  "from-[#e8f5f0] via-[#d4ece4] to-[#c8e6da]",
  "from-[#fdf6ec] via-[#f5e6cc] to-[#ecdbb5]",
  "from-[#f0f4f8] via-[#e2eaf2] to-[#d4e0ec]",
];
const sizes = ["row-span-2", "", "", "col-span-2", "", ""];
const lightTiles = [0, 3, 4, 5];

export function Gallery() {
  const { t } = useLanguage();
  const g = t.gallery;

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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            {g.h2a}
            <br />
            {g.h2b}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">{g.sub}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[180px]">
          {g.tiles.map((label, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative rounded-2xl overflow-hidden cursor-default ${sizes[i]}`}
              data-testid={`tile-gallery-${i}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${gradients[i]} transition-transform duration-500 group-hover:scale-105`} />
              <div className="absolute inset-0 opacity-5">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id={`grid-${i}`} width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="10" cy="10" r="1" fill="#D4AF7F" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
                </svg>
              </div>
              <div className="absolute inset-0 bg-[#0F172A]/0 group-hover:bg-[#0F172A]/40 transition-all duration-300 flex items-end">
                <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-300 w-full p-5">
                  <span className="text-white font-semibold text-sm tracking-wide" style={{ fontFamily: "'Manrope', sans-serif" }}>{label}</span>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300">
                <span className="text-center font-semibold text-sm px-4 leading-snug" style={{ fontFamily: "'Manrope', sans-serif", color: lightTiles.includes(i) ? "#0F172A" : "#D4AF7F" }}>
                  {label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
