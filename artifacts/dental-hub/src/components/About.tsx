import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const highlights = [
  "Patient-first philosophy — every treatment is tailored to your comfort",
  "Advanced sterilization protocols that exceed international standards",
  "Gentle techniques that make even complex procedures anxiety-free",
  "Trusted by local and international patients across Cairo",
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/8 px-4 py-1.5 mb-6">
              <span className="text-[#D4AF7F] text-sm font-semibold tracking-wide">About the Clinic</span>
            </div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight"
              style={{ fontFamily: "'Manrope', sans-serif" }}
            >
              A Practice Built on
              <br />
              <span className="text-[#D4AF7F]">Trust, Comfort</span>
              <br />& Precision.
            </h2>

            <div className="mt-6 h-px w-16 bg-[#D4AF7F]" />

            <p className="mt-6 text-[#1E293B] text-lg leading-relaxed">
              At Dr. Karim Alaa Dental Hub, we believe that exceptional dental care begins before
              the treatment room. From the moment you step in, our calm and welcoming atmosphere
              is designed to ease any apprehension and make you feel completely at home.
            </p>
            <p className="mt-4 text-slate-500 leading-relaxed">
              Dr. Karim Alaa combines years of professional expertise with a genuinely gentle
              touch — using only the most advanced dental technology to deliver precise,
              comfortable results. Whether you're here for a routine check-up or a full smile
              makeover, you'll receive the same level of care, attention, and respect.
            </p>
            <p className="mt-4 text-slate-500 leading-relaxed">
              Located in El Shorouk, Cairo, our clinic serves families, professionals, and
              international patients who refuse to compromise on quality or comfort.
            </p>

            <ul className="mt-8 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-[#D4AF7F] mt-0.5 shrink-0" />
                  <span className="text-[#1E293B] text-sm leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              {/* Main visual card */}
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] flex items-center justify-center relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-8 right-8 h-32 w-32 rounded-full border border-[#D4AF7F]/20" />
                <div className="absolute top-8 right-8 h-24 w-24 rounded-full border border-[#D4AF7F]/15" />
                <div className="absolute bottom-12 left-8 h-24 w-24 rounded-full bg-[#D4AF7F]/10 blur-2xl" />
                <div className="absolute top-1/4 left-1/4 h-40 w-40 rounded-full bg-blue-900/40 blur-3xl" />

                {/* Central SVG illustration */}
                <svg viewBox="0 0 300 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3/4 relative z-10 opacity-90">
                  {/* Tooth shape */}
                  <path d="M150 40 C110 40 80 70 80 110 C80 140 90 165 100 195 C110 225 115 265 130 280 C138 288 145 285 150 270 C155 285 162 288 170 280 C185 265 190 225 200 195 C210 165 220 140 220 110 C220 70 190 40 150 40Z" fill="none" stroke="#D4AF7F" strokeWidth="2" />
                  {/* Root lines */}
                  <path d="M120 240 C118 255 116 265 115 275" stroke="#D4AF7F" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
                  <path d="M150 270 L150 290" stroke="#D4AF7F" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
                  <path d="M180 240 C182 255 184 265 185 275" stroke="#D4AF7F" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
                  {/* Inner detail */}
                  <path d="M130 100 C130 85 170 85 170 100 C170 120 165 140 150 140 C135 140 130 120 130 100Z" fill="#D4AF7F" opacity="0.15" />
                  <circle cx="150" cy="110" r="20" fill="#D4AF7F" opacity="0.1" />
                  {/* Sparkle elements */}
                  <circle cx="90" cy="80" r="3" fill="#D4AF7F" opacity="0.6" />
                  <circle cx="210" cy="80" r="2" fill="#D4AF7F" opacity="0.4" />
                  <circle cx="75" cy="130" r="2" fill="#D4AF7F" opacity="0.4" />
                  <circle cx="225" cy="130" r="3" fill="#D4AF7F" opacity="0.6" />
                  {/* Label text */}
                  <text x="150" y="170" textAnchor="middle" fill="#D4AF7F" fontSize="11" fontFamily="Inter, sans-serif" opacity="0.8">Dr. Karim Alaa</text>
                  <text x="150" y="186" textAnchor="middle" fill="#8B9DC3" fontSize="9" fontFamily="Inter, sans-serif">Dental Hub</text>
                </svg>
              </div>

              {/* Floating info card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-[#E2E8F0] max-w-[200px]">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#D4AF7F] text-sm">★</span>
                  ))}
                </div>
                <div className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: "'Manrope', sans-serif" }}>5.0</div>
                <div className="text-xs text-slate-400 mt-0.5">87 verified reviews</div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#0F172A] rounded-2xl p-4 shadow-xl">
                <div className="text-[#D4AF7F] text-xs font-semibold text-center">Daily from</div>
                <div className="text-white text-xl font-bold text-center" style={{ fontFamily: "'Manrope', sans-serif" }}>10 AM</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
