import { motion } from "framer-motion";
import { Heart, Shield, Cpu, Award, Leaf, Globe } from "lucide-react";

const reasons = [
  {
    icon: Heart,
    title: "Gentle Treatment Approach",
    desc: "Every procedure is performed with a calm, careful touch — making even complex treatments feel comfortable and stress-free.",
  },
  {
    icon: Shield,
    title: "Advanced Sterilization Standards",
    desc: "Our sterilization protocols exceed international guidelines. Your safety is never negotiated — it's the foundation of everything we do.",
  },
  {
    icon: Cpu,
    title: "Modern Technology & Equipment",
    desc: "We invest in the latest dental technology so that your treatment is faster, more precise, and more comfortable than ever before.",
  },
  {
    icon: Award,
    title: "Experienced Professional Care",
    desc: "Dr. Karim Alaa brings deep expertise and a genuine passion for dentistry — the kind of skill that only comes from years of dedicated practice.",
  },
  {
    icon: Leaf,
    title: "Calm, Comfortable Atmosphere",
    desc: "From the reception to the treatment room, every detail of the clinic is designed to help you feel at ease and well cared for.",
  },
  {
    icon: Globe,
    title: "Trusted by International Patients",
    desc: "Patients from across Egypt and abroad choose us for our reputation for quality, cleanliness, and genuine human-centered care.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-[#0F172A] relative overflow-hidden">
      {/* Background orbs */}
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
            <span className="text-[#D4AF7F] text-sm font-semibold">Why Choose Us</span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Why Patients Choose
            <br />
            <span className="text-[#D4AF7F]">Dr. Karim Alaa</span>
          </h2>
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF7F] to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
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
              <h3
                className="text-lg font-bold text-white mb-3 leading-snug"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                {title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
