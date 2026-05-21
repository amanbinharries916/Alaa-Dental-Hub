import { motion } from "framer-motion";
import {
  Shield, Sparkles, Star, Sun, Layers, Activity,
  Zap, Crown, Smile, MessageCircle, Heart, AlertCircle,
} from "lucide-react";

const services = [
  { icon: Shield, title: "General Dentistry", desc: "Comprehensive check-ups and preventive care to keep your smile healthy for life." },
  { icon: Sparkles, title: "Teeth Cleaning & Scaling", desc: "Professional cleaning that removes plaque and tartar with precision and comfort." },
  { icon: Star, title: "Cosmetic Dentistry", desc: "Tailored cosmetic treatments designed to give you a confident, natural-looking smile." },
  { icon: Sun, title: "Teeth Whitening", desc: "Safe, effective whitening that brightens your smile several shades in a single visit." },
  { icon: Layers, title: "Dental Fillings", desc: "Tooth-colored fillings that restore function and blend seamlessly with your smile." },
  { icon: Activity, title: "Root Canal Treatment", desc: "Gentle, anxiety-free root canal therapy to save your natural tooth without discomfort." },
  { icon: Zap, title: "Wisdom Tooth Extraction", desc: "Smooth, careful extractions with minimal recovery time and maximum comfort." },
  { icon: Crown, title: "Crowns & Bridges", desc: "Custom-crafted restorations that look, feel, and function like natural teeth." },
  { icon: Smile, title: "Smile Makeovers", desc: "Complete smile transformations using a personalized combination of cosmetic treatments." },
  { icon: MessageCircle, title: "Dental Consultation", desc: "Thorough, relaxed consultations where your questions are always answered fully." },
  { icon: Heart, title: "Preventive Care", desc: "Education and treatments designed to prevent problems before they begin." },
  { icon: AlertCircle, title: "Emergency Dental Care", desc: "Fast, compassionate care for dental emergencies — we're here when you need us most." },
];

export function Services() {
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
            <span className="text-[#D4AF7F] text-sm font-semibold">Our Services</span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Everything Your Smile Needs
          </h2>
          <p className="mt-4 text-slate-500 text-lg leading-relaxed">
            Comprehensive dental care delivered with precision, warmth, and an unwavering commitment to your comfort.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default overflow-hidden"
              data-testid={`card-service-${i}`}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF7F] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] group-hover:bg-[#0F172A] transition-colors duration-300 mb-4">
                <Icon size={22} className="text-[#D4AF7F] group-hover:text-[#D4AF7F]" />
              </div>
              <h3
                className="text-base font-bold text-[#0F172A] mb-2 leading-snug"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                {title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
