import { motion } from "framer-motion";
import { Calendar, Phone, Star, Shield, Smile, Cpu } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const badges = [
  { icon: Star, label: "5.0 Rating" },
  { icon: Shield, label: "Sterilized Environment" },
  { icon: Smile, label: "Gentle Care" },
  { icon: Cpu, label: "Modern Equipment" },
];

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0F172A]"
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-10%] left-[-5%] h-[60vw] w-[60vw] max-h-[700px] max-w-[700px] rounded-full bg-[#D4AF7F]/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] h-[50vw] w-[50vw] max-h-[600px] max-w-[600px] rounded-full bg-blue-900/30 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[40vw] w-[40vw] max-h-[500px] max-w-[500px] rounded-full bg-[#D4AF7F]/5 blur-[80px]" />
      </div>

      {/* Decorative geometric SVG */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-10 hidden lg:block">
        <svg viewBox="0 0 600 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
          <circle cx="400" cy="200" r="200" stroke="#D4AF7F" strokeWidth="1" />
          <circle cx="400" cy="200" r="150" stroke="#D4AF7F" strokeWidth="0.5" />
          <circle cx="400" cy="200" r="100" stroke="#D4AF7F" strokeWidth="0.5" />
          <path d="M200 400 Q400 200 600 400 Q400 600 200 400Z" stroke="#D4AF7F" strokeWidth="0.5" fill="none" />
          <line x1="100" y1="0" x2="600" y2="800" stroke="#D4AF7F" strokeWidth="0.3" />
          <line x1="0" y1="200" x2="600" y2="600" stroke="#D4AF7F" strokeWidth="0.3" />
          <circle cx="350" cy="550" r="120" stroke="#D4AF7F" strokeWidth="0.8" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 pt-32 pb-24 text-center">
        {/* Pre-headline tag */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/10 px-4 py-1.5 mb-8"
        >
          <span className="h-2 w-2 rounded-full bg-[#D4AF7F] animate-pulse" />
          <span className="text-[#D4AF7F] text-sm font-medium tracking-wide">El Shorouk, Cairo — Now Accepting Patients</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight max-w-4xl mx-auto"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          Premium Dental Care
          <br />
          <span className="text-[#D4AF7F]">Designed Around</span>
          <br />
          Your Comfort.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
        >
          Experience gentle, advanced dentistry in a calm and welcoming
          environment. Trusted by 87+ patients — locally and internationally.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("appointment")}
            data-testid="button-hero-book"
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF7F] px-8 py-4 text-base font-bold text-[#0F172A] shadow-lg shadow-[#D4AF7F]/20 transition-all duration-300 hover:bg-[#c29b6b] hover:shadow-[#D4AF7F]/30 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Calendar size={20} />
            Book Appointment
          </button>
          <a
            href="tel:+201225188853"
            data-testid="link-hero-call"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/50 px-8 py-4 text-base font-semibold text-[#D4AF7F] transition-all duration-300 hover:bg-[#D4AF7F]/10 hover:border-[#D4AF7F]"
          >
            <Phone size={20} />
            Call Now
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur-sm"
            >
              <Icon size={14} className="text-[#D4AF7F]" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-20 flex justify-center"
        >
          <div className="flex flex-col items-center gap-2 text-slate-500 text-xs">
            <div className="h-10 w-px rounded-full bg-gradient-to-b from-transparent via-[#D4AF7F]/40 to-transparent animate-pulse" />
            <span className="tracking-widest uppercase text-[10px]">Scroll</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
