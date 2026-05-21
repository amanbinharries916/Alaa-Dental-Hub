import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string, closeMobile = false) => {
    const doScroll = () => {
      const element = document.querySelector(href);
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }
    };

    if (closeMobile) {
      setMobileMenuOpen(false);
      // Wait for the drawer close animation (300ms) before scrolling
      setTimeout(doScroll, 320);
    } else {
      doScroll();
    }
  };

  const navLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.services, href: "#services" },
    { name: t.nav.reviews, href: "#reviews" },
    { name: t.nav.gallery, href: "#gallery" },
    { name: t.nav.contact, href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection("#home")}
          className="flex items-center gap-2 group"
          data-testid="link-logo"
        >
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-[#D4AF7F] font-bold text-xl transition-transform group-hover:scale-105"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            DH
          </div>
          <span
            className={`font-bold text-lg hidden sm:block ${
              isScrolled ? "text-[#0F172A]" : "text-white md:text-[#0F172A]"
            }`}
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Dr. Karim Alaa Dental Hub
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm font-medium transition-colors hover:text-[#D4AF7F] ${
                    isScrolled ? "text-gray-600" : "text-gray-300 md:text-gray-600"
                  }`}
                  data-testid={`link-nav-${link.href.replace("#", "")}`}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>

          {/* Language toggle */}
          <div
            className="flex items-center rounded-full border border-[#E2E8F0] bg-white/80 p-0.5 gap-0.5"
            data-testid="toggle-language"
          >
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                lang === "en"
                  ? "bg-[#0F172A] text-[#D4AF7F] shadow-sm"
                  : "text-slate-500 hover:text-[#0F172A]"
              }`}
              data-testid="button-lang-en"
            >
              EN
            </button>
            <button
              onClick={() => setLang("ar")}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                lang === "ar"
                  ? "bg-[#0F172A] text-[#D4AF7F] shadow-sm"
                  : "text-slate-500 hover:text-[#0F172A]"
              }`}
              data-testid="button-lang-ar"
            >
              AR
            </button>
          </div>

          <Button
            className="bg-[#D4AF7F] text-[#0F172A] hover:bg-[#c29b6b] rounded-full px-6 font-bold"
            onClick={() => scrollToSection("#appointment")}
            data-testid="button-nav-appointment"
          >
            {t.nav.book}
          </Button>
        </nav>

        {/* Mobile right side */}
        <div className="md:hidden flex items-center gap-2">
          {/* Mobile language toggle */}
          <div
            className="flex items-center rounded-full border border-[#E2E8F0] bg-white/80 p-0.5 gap-0.5"
            data-testid="toggle-language-mobile"
          >
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all duration-200 ${
                lang === "en" ? "bg-[#0F172A] text-[#D4AF7F]" : "text-slate-500"
              }`}
              data-testid="button-lang-en-mobile"
            >
              EN
            </button>
            <button
              onClick={() => setLang("ar")}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all duration-200 ${
                lang === "ar" ? "bg-[#0F172A] text-[#D4AF7F]" : "text-slate-500"
              }`}
              data-testid="button-lang-ar-mobile"
            >
              AR
            </button>
          </div>

          <button
            className="p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? (
              <X size={24} className="text-[#0F172A]" />
            ) : (
              <Menu size={24} className={isScrolled ? "text-[#0F172A]" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href, true)}
                  className="text-left text-lg font-medium text-[#0F172A] py-3 border-b border-gray-50 hover:text-[#D4AF7F] transition-colors"
                  data-testid={`link-mobile-nav-${link.href.replace("#", "")}`}
                >
                  {link.name}
                </button>
              ))}
              <Button
                className="mt-4 bg-[#0F172A] text-[#D4AF7F] hover:bg-[#1E293B] w-full rounded-full"
                onClick={() => scrollToSection("#appointment", true)}
                data-testid="button-mobile-appointment"
              >
                {t.nav.book}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
