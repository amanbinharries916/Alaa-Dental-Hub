import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const cards = [
  {
    icon: MapPin,
    title: "Our Location",
    lines: ["El Shorouk, Cairo Governorate", "Egypt"],
    link: { href: "https://maps.google.com/?q=El+Shorouk+Cairo+Egypt", label: "Get Directions" },
  },
  {
    icon: Phone,
    title: "Contact Number",
    lines: ["+20 12 2518 8853"],
    link: { href: "tel:+201225188853", label: "Call Now" },
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Daily from 10:00 AM", "Including weekends"],
    link: null,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    lines: ["Quick, friendly replies", "during working hours"],
    link: { href: "https://wa.me/201225188853", label: "Message Us" },
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/8 px-4 py-1.5 mb-4">
            <span className="text-[#D4AF7F] text-sm font-semibold">Contact & Location</span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Find Us in El Shorouk
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            Conveniently located in El Shorouk, Cairo — serving the local community and patients from across Egypt and beyond.
          </p>
        </motion.div>

        {/* Info cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {cards.map(({ icon: Icon, title, lines, link }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-md transition-shadow duration-300"
              data-testid={`card-contact-${i}`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] mb-4">
                <Icon size={18} className="text-[#D4AF7F]" />
              </div>
              <div className="font-bold text-[#0F172A] text-sm mb-2" style={{ fontFamily: "'Manrope', sans-serif" }}>
                {title}
              </div>
              {lines.map((l) => (
                <div key={l} className="text-slate-500 text-sm leading-relaxed">{l}</div>
              ))}
              {link && (
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex mt-3 text-[#D4AF7F] text-xs font-semibold hover:underline"
                  data-testid={`link-contact-${title.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.label} →
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Map embed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-sm h-[360px] md:h-[420px]"
        >
          <iframe
            title="Dr. Karim Alaa Dental Hub Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110547.22718624025!2d31.59499935!3d30.11756675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145819f88c5a8e11%3A0x1e65e5cf6a0b0af5!2sShorouk%2C%20El%20Shorouk%20City%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2seg!4v1699000000000!5m2!1sen!2seg"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            data-testid="iframe-map"
          />
        </motion.div>
      </div>
    </section>
  );
}
