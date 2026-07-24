"use client";

import { useState, useEffect, useRef } from "react";
import { Terminal, Laptop, Moon, Sun, ArrowUpRight, Search, FileText, Mail, Keyboard, Eye, Printer, Download } from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useKeyboardShortcut } from "@/hooks/use-keyboard";

interface CommandItem {
  name: string;
  category: "Navigation" | "Actions" | "System";
  icon: React.ReactNode;
  action: () => void;
}

interface CommandBarProps {
  onPreviewResume?: () => void;
}

export default function CommandBar({ onPreviewResume }: CommandBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll Spy and Visible direction tracking state
  const [activeSection, setActiveSection] = useState("hero");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Toggle Command modal via custom keyboard hook
  useKeyboardShortcut("k", () => {
    setIsOpen((prev) => !prev);
  });

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll tracking & section observer effect
  useEffect(() => {
    const handleScrollEvent = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 20) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScrollEvent, { passive: true });

    // Scroll spy intersection observers (Client side only)
    const sections = ["hero", "about", "projects", "competencies", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-40% 0px -40% 0px",
          threshold: 0,
        }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      window.removeEventListener("scroll", handleScrollEvent);
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, [lastScrollY]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
      setSearch("");
      setActiveIndex(0);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.theme = isDark ? "dark" : "light";
    setIsOpen(false);
  };

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const handlePrintResume = () => {
    setIsOpen(false);
    const printWindow = window.open("/Gopi_Sardhana_Resume.pdf", "_blank");
    if (printWindow) {
      printWindow.focus();
      printWindow.print();
    }
  };

  const commands: CommandItem[] = [
    {
      name: "Navigate to About Me",
      category: "Navigation",
      icon: <Terminal className="h-4 w-4 text-primary" />,
      action: () => handleScroll("about"),
    },
    {
      name: "Navigate to Projects",
      category: "Navigation",
      icon: <Terminal className="h-4 w-4 text-primary" />,
      action: () => handleScroll("projects"),
    },
    {
      name: "Navigate to Technical Skills",
      category: "Navigation",
      icon: <Terminal className="h-4 w-4 text-primary" />,
      action: () => handleScroll("competencies"),
    },
    {
      name: "Download Resume PDF",
      category: "Actions",
      icon: <Download className="h-4 w-4 text-emerald-400" />,
      action: () => {
        const link = document.createElement("a");
        link.href = "/Gopi_Sardhana_Resume.pdf";
        link.download = "Gopi_Sardhana_Resume.pdf";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.click();
        setIsOpen(false);
      },
    },
    {
      name: "Copy Contact Email",
      category: "Actions",
      icon: <Mail className="h-4 w-4 text-accent" />,
      action: () => {
        navigator.clipboard.writeText("gopisardhana4674@gmail.com");
        setIsOpen(false);
      },
    },
    {
      name: "Toggle Dark / Light Theme",
      category: "System",
      icon: <Laptop className="h-4 w-4 text-indigo-400" />,
      action: toggleTheme,
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(search.toLowerCase())
  );

  // Reset active item index on filter change
  useEffect(() => {
    setActiveIndex(0);
  }, [search]);

  // Handle arrow key navigation inside modal lists
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCommands[activeIndex]) {
        filteredCommands[activeIndex].action();
      }
    }
  };

  const navItems = [
    { id: "hero", label: "Console" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "competencies", label: "Skills" },
  ];

  return (
    <>
      {/* Premium Floating Top Glass Navigation (Linear Design Aesthetic) */}
      <motion.nav
        initial={{ y: -80, opacity: 0, x: "-50%" }}
        animate={{
          y: isVisible ? 0 : -80,
          opacity: isVisible ? 1 : 0,
          x: "-50%",
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-40 h-11 bg-[#050816]/75 backdrop-blur-md border border-white/10 rounded-full p-1 shadow-[0_0_24px_rgba(0,0,0,0.4)] flex items-center gap-1 no-print max-w-[90vw] sm:max-w-none"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`relative text-xs font-mono font-medium h-full px-4 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {/* Sliding Capsule active highlight layer */}
              {isActive && (
                <motion.span
                  layoutId="activeNavTab"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}

        <div className="h-4 w-px bg-white/10 mx-1" />

        {/* Cmd+K trigger button */}
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1 px-3.5 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-[0.98] transition-all text-xs font-mono font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          aria-label="Open Command Menu Console"
        >
          <Keyboard className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">⌘K</span>
        </button>
      </motion.nav>

      {/* Command Menu Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 no-print">
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              ref={modalRef}
              className="relative w-full max-w-xl bg-card border border-border rounded-lg shadow-2xl overflow-hidden z-10"
            >
              {/* Search Bar Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  aria-label="Search portfolio commands"
                  className="w-full bg-transparent text-sm text-foreground focus:outline-none placeholder-muted-foreground font-mono"
                />
                <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[9px] font-mono text-muted-foreground">
                  ESC
                </kbd>
              </div>

              {/* Commands List Group */}
              <div className="max-h-[300px] overflow-y-auto p-2 scrollbar-none">
                {filteredCommands.length > 0 ? (
                  <div className="space-y-1">
                    {filteredCommands.map((cmd, index) => (
                      <button
                        key={cmd.name}
                        onClick={() => cmd.action()}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-left transition-colors font-mono text-xs ${
                          index === activeIndex
                            ? "bg-secondary text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {cmd.icon}
                          <span>{cmd.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground opacity-50 group-hover:opacity-100">
                          <span className="text-[9px] uppercase tracking-wide bg-secondary/80 border border-border px-1.5 py-0.5 rounded font-mono">
                            {cmd.category}
                          </span>
                          {index === activeIndex && <ArrowUpRight className="h-3 w-3" />}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center text-xs text-muted-foreground font-mono">
                    No results found for &ldquo;{search}&rdquo;
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
