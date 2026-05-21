import { motion } from "framer-motion";
import { Facebook, Instagram, MessageCircle, Phone, MapPin, Clock } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Smile Makeovers",
  "Emergency Dental Care",
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D4AF7F]/4 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Gold divider top */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF7F]/40 to-transparent mb-14" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
              className="flex items-center gap-3 mb-5 group"
              data-testid="link-footer-logo"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF7F] text-[#0F172A] font-bold text-lg"
                style={{ fontFamily: "'Manrope', sans-serif" }}>
                DH
              </div>
              <div>
                <div className="font-bold text-white text-sm leading-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  Dr. Karim Alaa
                </div>
                <div className="text-[#D4AF7F] text-xs">Dental Hub</div>
              </div>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Premium dental care in El Shorouk, Cairo. Where comfort, precision, and exceptional patient care come together.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/201225188853"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 hover:border-[#D4AF7F] hover:text-[#D4AF7F] transition-all duration-200"
                data-testid="link-footer-whatsapp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 hover:border-[#D4AF7F] hover:text-[#D4AF7F] transition-all duration-200"
                data-testid="link-footer-facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 hover:border-[#D4AF7F] hover:text-[#D4AF7F] transition-all duration-200"
                data-testid="link-footer-instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-sm mb-5 tracking-wide uppercase"
              style={{ fontFamily: "'Manrope', sans-serif" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                    className="text-slate-400 text-sm hover:text-[#D4AF7F] transition-colors duration-200"
                    data-testid={`link-footer-${label.toLowerCase()}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white text-sm mb-5 tracking-wide uppercase"
              style={{ fontFamily: "'Manrope', sans-serif" }}>
              Our Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); scrollTo("#services"); }}
                    className="text-slate-400 text-sm hover:text-[#D4AF7F] transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-sm mb-5 tracking-wide uppercase"
              style={{ fontFamily: "'Manrope', sans-serif" }}>
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#D4AF7F] mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  El Shorouk, Cairo Governorate, Egypt
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-[#D4AF7F] mt-0.5 shrink-0" />
                <a
                  href="tel:+201225188853"
                  className="text-slate-400 text-sm hover:text-[#D4AF7F] transition-colors"
                  data-testid="link-footer-phone"
                >
                  +20 12 2518 8853
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} className="text-[#D4AF7F] mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm">Daily from 10:00 AM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF7F]/30 to-transparent mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Dr. Karim Alaa Dental Hub. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Premium Dental Care With Comfort & Precision
          </p>
        </div>
      </div>
    </footer>
  );
}
