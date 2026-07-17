"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Heart, Shield } from "lucide-react";

export default function Footer() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const formatted = new Intl.DateTimeFormat("en-US", options).format(new Date());
      setTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="py-12 px-6 md:px-12 max-w-6xl mx-auto border-t border-border/40 font-mono text-[11px] text-muted-foreground">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* Left: Copyright & Custom Time Clock */}
        <div className="space-y-1">
          <p className="text-foreground">
            &copy; {new Date().getFullYear()} Gopi Sardhana. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 opacity-80">
            <span>IST:</span>
            <span className="text-primary font-medium tabular-nums">{time || "00:00:00"}</span>
            <span>(UTC+5:30)</span>
          </div>
        </div>

        {/* Center: Dynamic Stack Status */}
        <div className="flex items-center gap-2 px-3 py-1 rounded bg-secondary/30 border border-border/60 no-print">
          <Shield className="h-3 w-3 text-emerald-400" />
          <span>Status: Edge Node Online</span>
        </div>

        {/* Right: Quick Action Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded hover:bg-secondary/40 hover:text-foreground transition-all focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none no-print"
          aria-label="Scroll back to top of console page"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3 w-3 animate-bounce" />
        </button>
      </div>
    </footer>
  );
}
