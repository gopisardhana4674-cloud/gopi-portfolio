"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Terminal, Send, Server, Wifi, ShieldAlert, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function PlaygroundContact() {
  const [latency, setLatency] = useState<number>(42);
  const [latencyHistory, setLatencyHistory] = useState<number[]>([40, 42, 38, 45, 41, 44, 39, 42, 40, 43]);
  const [cpuLoad, setCpuLoad] = useState<number>(12);
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  // Mock server status updates with history mapping
  useEffect(() => {
    const interval = setInterval(() => {
      const nextLatency = Math.floor(Math.random() * 15) + 38;
      setLatency(nextLatency);
      setLatencyHistory((prev) => [...prev.slice(1), nextLatency]);
      setCpuLoad(Math.floor(Math.random() * 6) + 10);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const onSubmit = async (data: ContactFormValues) => {
    setFormStatus("loading");
    try {
      console.log("Dispatching message payload:", data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setFormStatus("success");
      reset();
      setTimeout(() => setFormStatus("idle"), 5000);
    } catch (e) {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  // Compute SVG polyline path mapping coordinates
  const sparklinePoints = latencyHistory
    .map((val, i) => {
      const x = (i * 90) / 9 + 5; // 5% border margin offset
      // Map latency values 30-60 to SVG height 5-25 (inverted height coordinates)
      const clampedVal = Math.max(30, Math.min(60, val));
      const y = 25 - ((clampedVal - 30) * 20) / 30;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section id="contact" className="py-20 px-6 md:px-12 max-w-6xl mx-auto border-b border-border/40">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Sandbox &amp; Contact Console</h2>
        <p className="text-muted-foreground text-sm max-w-xl">
          Interact with the live test status dashboard on the left or transmit messages straight to Gopi’s inbox.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
        {/* Left Column: Sandbox Developer Panel */}
        <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm no-print">
          {/* Terminal Window Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-secondary/30 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80"></span>
              <span className="h-3 w-3 rounded-full bg-amber-500/80"></span>
              <span className="h-3 w-3 rounded-full bg-emerald-500/80"></span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
              <Server className="h-3.5 w-3.5 text-accent animate-pulse" />
              <span>status_console.sh</span>
            </div>
          </div>

          {/* Terminal Logs Content */}
          <div className="p-5 font-mono text-xs space-y-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-primary font-bold">~</span>
              <span className="text-foreground">curl -s https://api.gopisardhana.dev/status</span>
            </div>

            <div className="space-y-2 bg-secondary/20 border border-border/60 rounded p-3">
              <div className="flex justify-between items-center h-10">
                <span className="flex items-center gap-1.5">
                  <Wifi className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Network Latency:</span>
                </span>
                <div className="flex items-center gap-3">
                  {/* Embedded polyline sparkline graph */}
                  <svg className="w-20 h-6 text-emerald-500 dark:text-emerald-400" viewBox="0 0 100 30" aria-hidden="true">
                    <polyline fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={sparklinePoints} />
                  </svg>
                  <span className="text-emerald-400 font-semibold w-8 text-right">{latency}ms</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>CPU Cluster Utilization:</span>
                <span className="text-indigo-400 font-semibold">{cpuLoad}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Server Environment:</span>
                <span className="text-foreground">Edge Runtime (Vercel)</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Status Code:</span>
                <span className="text-emerald-400 font-bold">200 OK</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold">~</span>
                <span className="text-foreground">tail -n 2 logs/build_activity.log</span>
              </div>
              <div className="text-[10px] text-muted-foreground/80 leading-relaxed pl-4 space-y-1">
                <p>[2026-07-17 18:04:12] SUCCESS - static route compiler bundles complete.</p>
                <p>[2026-07-17 18:12:44] INFO - user terminal session loaded successfully.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Request Form */}
        <div className="flex flex-col gap-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Input Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-mono text-muted-foreground">
                Name Input
              </label>
              <input
                id="name"
                type="text"
                {...register("name")}
                placeholder="Enter your name"
                className={`w-full h-11 px-3.5 rounded-md border bg-card text-sm focus:outline-none transition-all duration-200 focus:border-primary/80 focus:ring-1 focus:ring-primary/40 focus:scale-[1.005] ${
                  errors.name ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/30" : "border-border"
                }`}
              />
              {errors.name && (
                <p className="text-[11px] text-rose-500 font-mono mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Input Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-mono text-muted-foreground">
                Email Input
              </label>
              <input
                id="email"
                type="email"
                {...register("email")}
                placeholder="recruiter@company.com"
                className={`w-full h-11 px-3.5 rounded-md border bg-card text-sm focus:outline-none transition-all duration-200 focus:border-primary/80 focus:ring-1 focus:ring-primary/40 focus:scale-[1.005] ${
                  errors.email ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/30" : "border-border"
                }`}
              />
              {errors.email && (
                <p className="text-[11px] text-rose-500 font-mono mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Input Message */}
            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-mono text-muted-foreground">
                Message Content
              </label>
              <textarea
                id="message"
                rows={4}
                {...register("message")}
                placeholder="Hi Gopi, I looked at your system designs and would love to chat about..."
                className={`w-full p-3.5 rounded-md border bg-card text-sm focus:outline-none transition-all duration-200 focus:border-primary/80 focus:ring-1 focus:ring-primary/40 focus:scale-[1.005] resize-none ${
                  errors.message ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/30" : "border-border"
                }`}
              />
              {errors.message && (
                <p className="text-[11px] text-rose-500 font-mono mt-1">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Control Action Button */}
            <button
              id="contact-submit"
              type="submit"
              disabled={formStatus === "loading"}
              className="w-full flex items-center justify-center gap-2 h-11 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none no-print"
            >
              {formStatus === "loading" ? (
                <>
                  <span className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Transmit Query</span>
                </>
              )}
            </button>
          </form>

          {/* Inline Action Result Feedback Notifications */}
          {formStatus === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 dark:text-emerald-400 rounded-md"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <div className="text-xs space-y-1">
                <p className="font-semibold font-mono">Transmission Complete</p>
                <p className="opacity-90 leading-relaxed">Your message has been processed successfully. Gopi will follow up shortly.</p>
              </div>
            </motion.div>
          )}

          {formStatus === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-md"
            >
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <div className="text-xs space-y-1">
                <p className="font-semibold font-mono">Network Transmission Failure</p>
                <p className="opacity-90 leading-relaxed">Failed to send. Please check your network connection and try again.</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
