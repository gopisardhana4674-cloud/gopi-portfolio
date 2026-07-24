"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Send, 
  ShieldAlert, 
  CheckCircle2, 
  Mail,
  Linkedin,
  Github,
  FileText,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const contactSchema = z.object({
  name: z.string().min(2, "Full Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function PlaygroundContact() {
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setFormStatus("loading");
    try {
      const emailjs = (await import("@emailjs/browser")).default;

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS environment variables are not configured.");
      }

      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        },
        publicKey
      );

      if (result.status !== 200) {
        throw new Error(`EmailJS returned status ${result.status}: ${result.text}`);
      }

      setFormStatus("success");
      reset();
      setTimeout(() => setFormStatus("idle"), 6000);
    } catch (e: unknown) {
      if (e instanceof Error) {
        console.error("Email delivery failed:", e.message);
      } else {
        console.error("Email delivery failed:", JSON.stringify(e));
      }
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 7000);
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 px-6 md:px-12 max-w-5xl mx-auto select-none bg-transparent"
      aria-label="Contact Gopi Sardhana"
    >
      
      {/* Section Header */}
      <div className="mb-16 text-center max-w-2xl mx-auto">
        <span className="text-[10px] font-mono tracking-widest text-[#00F5FF] uppercase bg-[#00F5FF]/10 px-2.5 py-1 rounded-md border border-cyan-500/30">
          GET IN TOUCH
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight heading-gradient mt-4">
          Let&apos;s Build Something Intelligent Together
        </h2>
        <p className="text-[#94A3B8] text-sm max-w-xl mx-auto mt-2 leading-relaxed font-sans">
          Open for Software Engineering and AI internship opportunities. Fill out the form below or reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct Info & Availability (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Availability Card */}
          <div className="card-dark p-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00F5FF] animate-pulse shadow-[0_0_8px_#00F5FF]" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F8FAFC]">
                CURRENT AVAILABILITY
              </h3>
            </div>

            <div className="space-y-3 text-xs font-mono text-[#CBD5E1]">
              <div className="flex justify-between items-center border-b border-cyan-500/20 pb-2">
                <span className="text-[#94A3B8]">ROLES:</span>
                <span className="text-[#00F5FF] font-semibold">SE / AI Intern</span>
              </div>
              <div className="flex justify-between items-center border-b border-cyan-500/20 pb-2">
                <span className="text-[#94A3B8]">TIMELINE:</span>
                <span className="text-[#F8FAFC] font-semibold">Immediate / 2026</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#94A3B8]">LOCATION:</span>
                <span className="text-[#F8FAFC] font-semibold">Open to Remote / Onsite</span>
              </div>
            </div>
          </div>

          {/* Direct Communication Channels */}
          <div className="card-dark p-6 space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#CBD5E1]">
              DIRECT CONTACT
            </h3>

            <div className="space-y-3 text-xs font-mono">
              <a
                href="mailto:gopisardhana4674@gmail.com"
                className="flex items-center justify-between p-3 rounded-xl border border-cyan-500/20 bg-[#0F172A]/50 hover:bg-[#0F172A] hover:border-[#00F5FF]/50 text-[#CBD5E1] hover:text-[#00F5FF] transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#00F5FF] group-hover:scale-110 transition-transform" />
                  <span>gopisardhana4674@gmail.com</span>
                </div>
                <span className="text-[10px] text-[#94A3B8]">Primary</span>
              </a>

              <a
                href="https://www.linkedin.com/in/gopi-sardhana"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-cyan-500/20 bg-[#0F172A]/50 hover:bg-[#0F172A] hover:border-[#00F5FF]/50 text-[#CBD5E1] hover:text-[#00F5FF] transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[#3B82F6] group-hover:scale-110 transition-transform" />
                  <span>LinkedIn Profile</span>
                </div>
                <span className="text-[10px] text-[#94A3B8]">Connect</span>
              </a>

              <a
                href="https://github.com/gopisardhana4674-cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-cyan-500/20 bg-[#0F172A]/50 hover:bg-[#0F172A] hover:border-[#00F5FF]/50 text-[#CBD5E1] hover:text-[#00F5FF] transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[#8B5CF6] group-hover:scale-110 transition-transform" />
                  <span>GitHub Profile</span>
                </div>
                <span className="text-[10px] text-[#94A3B8]">Code</span>
              </a>

              <a
                href="/Gopi_Sardhana_Resume.pdf"
                download="Gopi_Sardhana_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-cyan-500/20 bg-[#0F172A]/50 hover:bg-[#0F172A] hover:border-[#00F5FF]/50 text-[#CBD5E1] hover:text-[#00F5FF] transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-[#00F5FF] group-hover:scale-110 transition-transform" />
                  <span>Download Resume PDF</span>
                </div>
                <span className="text-[10px] text-[#94A3B8]">PDF</span>
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: Contact Request Form (7 Columns) */}
        <div className="lg:col-span-7 card-dark p-6 sm:p-8">
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Input Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-mono text-[#CBD5E1]">
                Full Name <span className="text-rose-400">*</span>
              </label>
              <input
                id="name"
                type="text"
                {...register("name")}
                placeholder="e.g. Alex Mercer"
                autoComplete="name"
                className={`w-full h-10 px-3.5 rounded-xl border bg-[#0B0F19] text-xs text-[#F8FAFC] focus:outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#00F5FF] focus-visible:border-[#00F5FF] ${
                  errors.name ? "border-rose-500/60 focus-visible:ring-rose-500/30" : "border-cyan-500/20"
                }`}
              />
              {errors.name && (
                <p className="text-[10px] text-rose-400 font-mono mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Input Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-mono text-[#CBD5E1]">
                Email Address <span className="text-rose-400">*</span>
              </label>
              <input
                id="email"
                type="email"
                {...register("email")}
                placeholder="recruiter@company.com"
                autoComplete="email"
                className={`w-full h-10 px-3.5 rounded-xl border bg-[#0B0F19] text-xs text-[#F8FAFC] focus:outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#00F5FF] focus-visible:border-[#00F5FF] ${
                  errors.email ? "border-rose-500/60 focus-visible:ring-rose-500/30" : "border-cyan-500/20"
                }`}
              />
              {errors.email && (
                <p className="text-[10px] text-rose-400 font-mono mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Input Subject */}
            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-xs font-mono text-[#CBD5E1]">
                Subject <span className="text-rose-400">*</span>
              </label>
              <input
                id="subject"
                type="text"
                {...register("subject")}
                placeholder="Software Engineering / AI Internship Opportunity"
                className={`w-full h-10 px-3.5 rounded-xl border bg-[#0B0F19] text-xs text-[#F8FAFC] focus:outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#00F5FF] focus-visible:border-[#00F5FF] ${
                  errors.subject ? "border-rose-500/60 focus-visible:ring-rose-500/30" : "border-cyan-500/20"
                }`}
              />
              {errors.subject && (
                <p className="text-[10px] text-rose-400 font-mono mt-1">{errors.subject.message}</p>
              )}
            </div>

            {/* Input Message */}
            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-mono text-[#CBD5E1]">
                Message <span className="text-rose-400">*</span>
              </label>
              <textarea
                id="message"
                rows={4}
                {...register("message")}
                placeholder="Hi Gopi, I came across your portfolio and would like to discuss..."
                className={`w-full p-3.5 rounded-xl border bg-[#0B0F19] text-xs text-[#F8FAFC] focus:outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#00F5FF] focus-visible:border-[#00F5FF] resize-none ${
                  errors.message ? "border-rose-500/60 focus-visible:ring-rose-500/30" : "border-cyan-500/20"
                }`}
              />
              {errors.message && (
                <p className="text-[10px] text-rose-400 font-mono mt-1">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Control Action Button */}
            <button
              id="contact-submit"
              type="submit"
              disabled={formStatus === "loading"}
              className="w-full flex items-center justify-center gap-2 h-11 rounded-xl btn-primary-gradient text-xs uppercase tracking-wider disabled:opacity-50 disabled:pointer-events-none shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
            >
              {formStatus === "loading" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0B0F19]" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5 text-[#0B0F19]" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>

          {/* Feedback alerts */}
          <AnimatePresence mode="wait">
            {formStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-start gap-2.5 p-4 mt-4 bg-[#00F5FF]/10 border border-[#00F5FF]/30 text-[#00F5FF] rounded-xl"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <div className="text-xs font-mono leading-relaxed space-y-1">
                  <p className="font-bold">MESSAGE DELIVERED</p>
                  <p className="opacity-90">Thank you! Your message has been sent successfully. I&apos;ll get back to you as soon as possible.</p>
                </div>
              </motion.div>
            )}

            {formStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-start gap-2.5 p-4 mt-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl"
              >
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                <div className="text-xs font-mono leading-relaxed space-y-1">
                  <p className="font-bold">DELIVERY ERROR</p>
                  <p className="opacity-90">Something went wrong. Please try again or email me directly at gopisardhana4674@gmail.com.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
