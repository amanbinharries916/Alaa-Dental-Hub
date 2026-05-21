import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calendar, Phone, MessageCircle, CheckCircle, Clock, ExternalLink } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";

const CLINIC_PHONE = "201225188853";

function buildWhatsAppUrl(name: string, phone: string, service: string, date: string, message: string, lang: string): string {
  const isAr = lang === "ar";
  const text = isAr
    ? `مرحباً، أود حجز موعد في عيادة د. كريم علاء للأسنان.\n\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالخدمة: ${service}${date ? `\nالتاريخ المفضل: ${date}` : ""}${message ? `\nملاحظات: ${message}` : ""}\n\nشكراً لكم.`
    : `Hello, I'd like to book an appointment at Dr. Karim Alaa Dental Hub.\n\nName: ${name}\nPhone: ${phone}\nService: ${service}${date ? `\nPreferred Date: ${date}` : ""}${message ? `\nMessage: ${message}` : ""}\n\nThank you.`;
  return `https://wa.me/${CLINIC_PHONE}?text=${encodeURIComponent(text)}`;
}

export function AppointmentCTA() {
  const { t, lang } = useLanguage();
  const ap = t.appointment;
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const schema = z.object({
    name: z.string().min(2, ap.form.errors.name),
    phone: z.string().min(8, ap.form.errors.phone),
    service: z.string().min(1, ap.form.errors.service),
    date: z.string().optional(),
    message: z.string().optional(),
  });

  type FormValues = z.infer<typeof schema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", service: "", date: "", message: "" },
  });

  const onSubmit = (values: FormValues) => {
    const url = buildWhatsAppUrl(values.name, values.phone, values.service, values.date || "", values.message || "", lang);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => setSubmitted(true), 300);
  };

  return (
    <section id="appointment" className="py-24 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-[#D4AF7F]/8 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-800/20 blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7F]/30 bg-[#D4AF7F]/10 px-4 py-1.5 mb-4">
            <span className="text-[#D4AF7F] text-sm font-semibold">{ap.badge}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            {ap.h2a}
            <br />
            <span className="text-[#D4AF7F]">{ap.h2b}</span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">{ap.sub}</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <div className="h-16 w-16 rounded-full bg-[#D4AF7F]/20 flex items-center justify-center">
                  <CheckCircle size={32} className="text-[#D4AF7F]" />
                </div>
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  {ap.form.successTitle}
                </h3>
                <p className="text-slate-400 max-w-xs leading-relaxed">{ap.form.successMsg}</p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-white font-semibold text-sm hover:bg-[#20ba59] transition-colors"
                    data-testid="link-whatsapp-resend"
                  >
                    <MessageCircle size={18} />
                    {ap.sidebar.waAction}
                    <ExternalLink size={14} />
                  </a>
                )}
                <button
                  onClick={() => { setSubmitted(false); setWhatsappUrl(null); form.reset(); }}
                  className="text-[#D4AF7F] text-sm hover:underline mt-1"
                  data-testid="button-appointment-reset"
                >
                  {lang === "ar" ? "حجز موعد آخر" : "Book another appointment"}
                </button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-300 text-sm">{ap.form.name}</FormLabel>
                          <FormControl>
                            <Input placeholder={ap.form.namePlaceholder} {...field}
                              className="bg-white/8 border-white/15 text-white placeholder:text-slate-500 focus:border-[#D4AF7F] rounded-xl"
                              data-testid="input-appointment-name" />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-300 text-sm">{ap.form.phone}</FormLabel>
                          <FormControl>
                            <Input placeholder={ap.form.phonePlaceholder} {...field}
                              className="bg-white/8 border-white/15 text-white placeholder:text-slate-500 focus:border-[#D4AF7F] rounded-xl"
                              data-testid="input-appointment-phone" />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300 text-sm">{ap.form.service}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/8 border-white/15 text-white rounded-xl focus:border-[#D4AF7F]" data-testid="select-appointment-service">
                              <SelectValue placeholder={ap.form.servicePlaceholder} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ap.services.map((s) => (
                              <SelectItem key={s} value={s}>{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300 text-sm">{ap.form.date}</FormLabel>
                        <FormControl>
                          <Input type="date" {...field}
                            className="bg-white/8 border-white/15 text-white focus:border-[#D4AF7F] rounded-xl [color-scheme:dark]"
                            data-testid="input-appointment-date" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300 text-sm">{ap.form.message}</FormLabel>
                        <FormControl>
                          <Textarea placeholder={ap.form.messagePlaceholder} rows={3} {...field}
                            className="bg-white/8 border-white/15 text-white placeholder:text-slate-500 focus:border-[#D4AF7F] rounded-xl resize-none"
                            data-testid="textarea-appointment-message" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#25D366] py-4 text-base font-bold text-white hover:bg-[#20ba59] transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/20 flex items-center justify-center gap-2"
                    data-testid="button-appointment-submit"
                  >
                    <MessageCircle size={20} />
                    {ap.form.submit}
                  </button>
                  <p className="text-center text-slate-500 text-xs">
                    {lang === "ar"
                      ? "سيفتح واتساب لإرسال طلبك مباشرة إلى العيادة"
                      : "Opens WhatsApp to send your request directly to the clinic"}
                  </p>
                </form>
              </Form>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF7F]/15 mb-4">
                <Phone size={20} className="text-[#D4AF7F]" />
              </div>
              <div className="text-slate-300 text-sm mb-1">{ap.sidebar.callLabel}</div>
              <a href="tel:+201225188853" className="text-white font-bold text-lg hover:text-[#D4AF7F] transition-colors" style={{ fontFamily: "'Manrope', sans-serif" }} data-testid="link-appointment-phone">
                +20 12 2518 8853
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/20 mb-4">
                <MessageCircle size={20} className="text-[#25D366]" />
              </div>
              <div className="text-slate-300 text-sm mb-1">{ap.sidebar.waLabel}</div>
              <a
                href={`https://wa.me/${CLINIC_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-bold text-lg hover:text-[#25D366] transition-colors"
                style={{ fontFamily: "'Manrope', sans-serif" }}
                data-testid="link-appointment-whatsapp"
              >
                {ap.sidebar.waAction}
              </a>
              <div className="text-slate-500 text-xs mt-1">{ap.sidebar.waNote}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF7F]/15 mb-4">
                <Clock size={20} className="text-[#D4AF7F]" />
              </div>
              <div className="text-slate-300 text-sm mb-1">{ap.sidebar.hoursLabel}</div>
              <div className="text-white font-bold text-lg" style={{ fontFamily: "'Manrope', sans-serif" }}>{ap.sidebar.hoursValue}</div>
              <div className="text-slate-500 text-xs mt-1">{ap.sidebar.hoursNote}</div>
            </div>

            <div className="rounded-2xl border border-[#D4AF7F]/20 bg-[#D4AF7F]/8 p-6">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[#D4AF7F]">★</span>)}
              </div>
              <p className="text-slate-300 text-sm italic leading-relaxed">{ap.sidebar.quote}</p>
              <div className="text-[#D4AF7F] text-xs font-semibold mt-3">{ap.sidebar.quoteAuthor}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
