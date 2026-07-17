"use client";

import { useState, useEffect, useRef } from "react";
import { Terminal, Laptop, Moon, Sun, ArrowUpRight, Search, FileText, Mail, Keyboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useKeyboardShortcut } from "@/hooks/use-keyboard";

interface CommandItem {
  name: string;
  category: "Navigation" | "Actions" | "System";
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

  const commands: CommandItem[] = [
    {
      name: "Navigate to Projects",
      category: "Navigation",
      icon: <Terminal className="h-4 w-4 text-primary" />,
      action: () => handleScroll("projects"),
    },
    {
      name: "Navigate to Competencies",
      category: "Navigation",
      icon: <Terminal className="h-4 w-4 text-primary" />,
      action: () => handleScroll("competencies"),
    },
    {
      name: "Navigate to Timeline",
      category: "Navigation",
      icon: <Terminal className="h-4 w-4 text-primary" />,
      action: () => handleScroll("timeline"),
    },
    {
      name: "Navigate to Contact",
      category: "Navigation",
      icon: <Terminal className="h-4 w-4 text-primary" />,
      action: () => handleScroll("contact"),
    },
    {
      name: "Download Resume PDF",
      category: "Actions",
      icon: <FileText className="h-4 w-4 text-accent" />,
      action: () => {
        const link = document.createElement("a");
        link.href = "/assets/resume.pdf";
        link.download = "resume.pdf";
        link.click();
        setIsOpen(false);
      },
    },
    {
      name: "Copy Contact Email",
      category: "Actions",
      icon: <Mail className="h-4 w-4 text-accent" />,
      action: () => {
        navigator.clipboard.writeText("gopisardhana@gmail.com");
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

  return (
    <>
      {/* Floating Bottom Nav HUD Pill (Always Visible) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-card/85 backdrop-blur-md border border-border/80 rounded-full py-2 px-4 shadow-lg flex items-center gap-1.5 no-print">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-xs font-mono font-medium px-3.5 py-1.5 rounded-full hover:bg-secondary/40 text-muted-foreground hover:text-foreground transition-colors"
        >
          Console
        </button>
        <button
          onClick={() => handleScroll("projects")}
          className="text-xs font-mono font-medium px-3.5 py-1.5 rounded-full hover:bg-secondary/40 text-muted-foreground hover:text-foreground transition-colors"
        >
          Projects
        </button>
        <button
          onClick={() => handleScroll("competencies")}
          className="text-xs font-mono font-medium px-3.5 py-1.5 rounded-full hover:bg-secondary/40 text-muted-foreground hover:text-foreground transition-colors"
        >
          Skills
        </button>
        <button
          onClick={() => handleScroll("timeline")}
          className="text-xs font-mono font-medium px-3.5 py-1.5 rounded-full hover:bg-secondary/40 text-muted-foreground hover:text-foreground transition-colors"
        >
          Timeline
        </button>
        <div className="h-4 w-px bg-border/80 mx-1" />
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1.5 text-xs font-mono font-medium px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all shadow-sm"
          aria-label="Open Command Menu Console"
        >
          <Keyboard className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">⌘K</span>
        </button>
      </nav>

      {/* Backdrop & Modal overlay */}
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
