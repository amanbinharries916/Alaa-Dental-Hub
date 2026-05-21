import { motion } from "framer-motion";

const tiles = [
  { label: "Modern Reception", gradient: "from-[#D4AF7F]/40 via-[#c29b6b]/20 to-[#F8FAFC]", size: "row-span-2" },
  { label: "Treatment Suite", gradient: "from-[#0F172A] via-[#1E293B] to-[#0F172A]", size: "" },
  { label: "Advanced Equipment", gradient: "from-[#1E293B] via-[#0F172A] to-[#1a2540]", size: "" },
  { label: "Sterilization Room", gradient: "from-[#e8f5f0] via-[#d4ece4] to-[#c8e6da]", size: "col-span-2" },
  { label: "Consultation Room", gradient: "from-[#fdf6ec] via-[#f5e6cc] to-[#ecdbb5]", size: "" },
  { label: "Patient Comfort Area", gradient: "from-[#f0f4f8] via-[#e2eaf2] to-[#d4e0ec]", size: "" },
];

export function Gallery() {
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
            <span className="text-[#D4AF7F] text-sm font-semibold">Our Clinic</span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            A Space Designed
            <br />
            for Your Comfort
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            Every corner of our clinic is thoughtfully designed to feel calm, clean, and welcoming.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[180px]">
          {tiles.map(({ label, gradient, size }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative rounded-2xl overflow-hidden cursor-default ${size}`}
              data-testid={`tile-gallery-${i}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-500 group-hover:scale-105`} />
              {/* Decorative pattern overlay */}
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
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#0F172A]/0 group-hover:bg-[#0F172A]/40 transition-all duration-300 flex items-end">
                <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-300 w-full p-5">
                  <span className="text-white font-semibold text-sm tracking-wide"
                    style={{ fontFamily: "'Manrope', sans-serif" }}>
                    {label}
                  </span>
                </div>
              </div>
              {/* Default label */}
              <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300">
                <span
                  className="text-center font-semibold text-sm px-4 leading-snug"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    color: label.includes("Reception") || label.includes("Comfort") || label.includes("Consult") || label.includes("Sterile")
                      ? "#0F172A"
                      : "#D4AF7F",
                  }}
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
