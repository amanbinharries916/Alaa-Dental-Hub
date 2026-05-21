import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStats } from "@/components/TrustStats";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Reviews } from "@/components/Reviews";
import { Gallery } from "@/components/Gallery";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  const scrollToAppointment = () => {
    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-accent/30">
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <About />
        <Services />
        <WhyChooseUs />
        <Reviews />
        <Gallery />
        <AppointmentCTA />
        <Contact />
      </main>
      <Footer />

      {/* Mobile floating CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <button
          className="w-full inline-flex items-center justify-center gap-2 bg-[#D4AF7F] text-[#0F172A] hover:bg-[#c29b6b] rounded-full py-4 shadow-xl shadow-black/10 font-bold text-base transition-all duration-300"
          onClick={scrollToAppointment}
          data-testid="button-mobile-floating-appointment"
        >
          <Calendar className="h-5 w-5" />
          {t.mobileBookBtn}
        </button>
      </div>
    </div>
  );
}
