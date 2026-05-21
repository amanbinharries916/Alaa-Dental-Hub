import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calendar, Phone, MessageCircle, CheckCircle, Clock } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  date: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const services = [
  "General Dentistry",
  "Teeth Cleaning & Scaling",
  "Cosmetic Dentistry",
  "Teeth Whitening",
  "Dental Fillings",
  "Root Canal Treatment",
  "Wisdom Tooth Extraction",
  "Dental Crowns & Bridges",
  "Smile Makeovers",
  "Dental Consultation",
  "Preventive Care",
  "Emergency Dental Care",
];

export function AppointmentCTA() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", service: "", date: "", message: "" },
  });

  const onSubmit = (_values: FormValues) => {
    setTimeout(() => setSubmitted(true), 600);
  };

  return (
    <section id="appointment" className="py-24 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] relative overflow-hidden">
      {/* Ambient orbs */}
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
            <span className="text-[#D4AF7F] text-sm font-semibold">Book Appointment</span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Your Comfortable Smile
            <br />
            <span className="text-[#D4AF7F]">Journey Starts Here.</span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            Book your consultation today. No anxiety — just gentle, expert care.
          </p>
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
                  Request Received
                </h3>
                <p className="text-slate-400 max-w-xs leading-relaxed">
                  Thank you! We'll contact you shortly to confirm your appointment.
                </p>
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
                          <FormLabel className="text-slate-300 text-sm">Full Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              {...field}
                              className="bg-white/8 border-white/15 text-white placeholder:text-slate-500 focus:border-[#D4AF7F] rounded-xl"
                              data-testid="input-appointment-name"
                            />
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
                          <FormLabel className="text-slate-300 text-sm">Phone Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="+20 12 2518 8853"
                              {...field}
                              className="bg-white/8 border-white/15 text-white placeholder:text-slate-500 focus:border-[#D4AF7F] rounded-xl"
                              data-testid="input-appointment-phone"
                            />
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
                        <FormLabel className="text-slate-300 text-sm">Service Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger
                              className="bg-white/8 border-white/15 text-white rounded-xl focus:border-[#D4AF7F]"
                              data-testid="select-appointment-service"
                            >
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {services.map((s) => (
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
                        <FormLabel className="text-slate-300 text-sm">Preferred Date (optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                            className="bg-white/8 border-white/15 text-white focus:border-[#D4AF7F] rounded-xl [color-scheme:dark]"
                            data-testid="input-appointment-date"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300 text-sm">Message (optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us anything that would help us prepare for your visit..."
                            rows={3}
                            {...field}
                            className="bg-white/8 border-white/15 text-white placeholder:text-slate-500 focus:border-[#D4AF7F] rounded-xl resize-none"
                            data-testid="textarea-appointment-message"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#D4AF7F] py-4 text-base font-bold text-[#0F172A] hover:bg-[#c29b6b] transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF7F]/20"
                    data-testid="button-appointment-submit"
                  >
                    Request Appointment
                  </button>
                </form>
              </Form>
            )}
          </motion.div>

          {/* Contact sidebar */}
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
              <div className="text-slate-300 text-sm mb-1">Call us directly</div>
              <a
                href="tel:+201225188853"
                className="text-white font-bold text-lg hover:text-[#D4AF7F] transition-colors"
                style={{ fontFamily: "'Manrope', sans-serif" }}
                data-testid="link-appointment-phone"
              >
                +20 12 2518 8853
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF7F]/15 mb-4">
                <MessageCircle size={20} className="text-[#D4AF7F]" />
              </div>
              <div className="text-slate-300 text-sm mb-1">WhatsApp</div>
              <a
                href="https://wa.me/201225188853"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-bold text-lg hover:text-[#D4AF7F] transition-colors"
                style={{ fontFamily: "'Manrope', sans-serif" }}
                data-testid="link-appointment-whatsapp"
              >
                Message Us
              </a>
              <div className="text-slate-500 text-xs mt-1">Quick replies during working hours</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF7F]/15 mb-4">
                <Clock size={20} className="text-[#D4AF7F]" />
              </div>
              <div className="text-slate-300 text-sm mb-1">Working Hours</div>
              <div className="text-white font-bold text-lg" style={{ fontFamily: "'Manrope', sans-serif" }}>
                Daily from 10 AM
              </div>
              <div className="text-slate-500 text-xs mt-1">Including weekends</div>
            </div>

            <div className="rounded-2xl border border-[#D4AF7F]/20 bg-[#D4AF7F]/8 p-6">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[#D4AF7F]">★</span>)}
              </div>
              <p className="text-slate-300 text-sm italic leading-relaxed">
                "The most comfortable dental experience I've ever had. I'll never go anywhere else."
              </p>
              <div className="text-[#D4AF7F] text-xs font-semibold mt-3">— Verified Patient</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
