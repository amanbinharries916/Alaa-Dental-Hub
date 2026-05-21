import { motion } from "framer-motion";
import {
  Shield, Sparkles, Star, Sun, Layers, Activity,
  Zap, Crown, Smile, MessageCircle, Heart, AlertCircle,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [Shield, Sparkles, Star, Sun, Layers, Activity, Zap, Crown, Smile, MessageCircle, Heart, AlertCircle];

export function Services() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section id="services" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/8 px-4 py-1.5 mb-4">
            <span className="text-[#D4AF7F] text-sm font-semibold">{s.badge}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            {s.h2}
          </h2>
          <p className="mt-4 text-slate-500 text-lg leading-relaxed">{s.sub}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {s.items.map(({ title, desc }, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default overflow-hidden"
                data-testid={`card-service-${i}`}
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF7F] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] group-hover:bg-[#0F172A] transition-colors duration-300 mb-4">
                  <Icon size={22} className="text-[#D4AF7F]" />
                </div>
                <h3 className="text-base font-bold text-[#0F172A] mb-2 leading-snug" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  {title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
