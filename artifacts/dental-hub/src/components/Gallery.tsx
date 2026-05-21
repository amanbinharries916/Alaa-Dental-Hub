import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const images = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=900&fit=crop&q=80",
    alt: "Modern dental reception area",
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffbb175d3fc?w=800&h=400&fit=crop&q=80",
    alt: "Dental treatment suite",
  },
  {
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=400&fit=crop&q=80",
    alt: "Advanced dental equipment",
  },
  {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=400&fit=crop&q=80",
    alt: "Sterilization room",
  },
  {
    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop&q=80",
    alt: "Dental consultation room",
  },
  {
    src: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&h=400&fit=crop&q=80",
    alt: "Patient comfort area",
  },
];

const sizes = ["row-span-2", "", "", "col-span-2", "", ""];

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
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            {g.h2a}
            <br />
            {g.h2b}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">{g.sub}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px]">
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
              {/* Real photo */}
              <img
                src={images[i].src}
                alt={images[i].alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                loading="lazy"
              />

              {/* Permanent dark gradient at bottom for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/10 to-transparent" />

              {/* Gold top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#D4AF7F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Label always visible at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span
                  className="text-white font-semibold text-sm tracking-wide drop-shadow-md"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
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
