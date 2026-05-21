import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 87, suffix: "+", label: "Happy Patients", sublabel: "Verified Reviews" },
  { value: 5.0, suffix: "★", label: "Patient Rating", sublabel: "Average Score" },
  { value: 100, suffix: "%", label: "Sterilization", sublabel: "Zero Compromise" },
  { value: 10, suffix: "+", label: "Years Experience", sublabel: "Professional Care" },
];

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * target).toFixed(1)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatCard({ value, suffix, label, sublabel, delay }: {
  value: number; suffix: string; label: string; sublabel: string; delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const count = useCountUp(value, 1600, triggered);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTriggered(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const display = value % 1 !== 0 ? count.toFixed(1) : Math.round(count).toString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow duration-300 group"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-16 rounded-full bg-[#D4AF7F] group-hover:w-24 transition-all duration-500" />
      <div
        className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-4 tabular-nums"
        style={{ fontFamily: "'Manrope', sans-serif" }}
        data-testid={`stat-${label.toLowerCase().replace(/\s/g, "-")}`}
      >
        {display}
        <span className="text-[#D4AF7F]">{suffix}</span>
      </div>
      <div className="mt-2 text-base font-semibold text-[#1E293B]">{label}</div>
      <div className="mt-1 text-sm text-slate-400">{sublabel}</div>
    </motion.div>
  );
}

export function TrustStats() {
  return (
    <section id="trust" className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
