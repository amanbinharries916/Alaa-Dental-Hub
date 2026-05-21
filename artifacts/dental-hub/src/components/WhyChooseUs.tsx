import { motion } from "framer-motion";
import { Heart, Shield, Cpu, Award, Leaf, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [Heart, Shield, Cpu, Award, Leaf, Globe];

export function WhyChooseUs() {
  const { t } = useLanguage();
  const w = t.why;

  return (
    <section id="why" className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-[#D4AF7F]/5 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-900/20 blur-[100px]" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/10 px-4 py-1.5 mb-4">
            <span className="text-[#D4AF7F] text-sm font-semibold">{w.badge}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            {w.h2a}
            <br />
            <span className="text-[#D4AF7F]">{w.h2b}</span>
          </h2>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF7F] to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {w.items.map(({ title, desc }, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl border border-white/8 bg-white/4 p-8 backdrop-blur-sm hover:border-[#D4AF7F]/30 hover:bg-white/6 transition-all duration-300"
                data-testid={`card-reason-${i}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF7F]/10 border border-[#D4AF7F]/20 mb-5 group-hover:bg-[#D4AF7F]/20 transition-colors duration-300">
                  <Icon size={22} className="text-[#D4AF7F]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 leading-snug" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  {title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
