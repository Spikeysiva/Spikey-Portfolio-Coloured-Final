import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { ToolTileIcon } from "./ToolLogos";

export type RoutePath = "/" | "/about" | "/projects" | "/playground";

interface NavbarProps {
  activePath?: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onOpenShowreel: () => void;
  themeMode: "light" | "dark";
  onToggleTheme: () => void;
}

const TOOL_BADGES = [
  { slug: "illustrator", name: "Illustrator", bg: "#2B1805", color: "#FF9A00" },
  { slug: "photoshop", name: "Photoshop", bg: "#091B30", color: "#38BDF8" },
  { slug: "after-effects", name: "After Effects", bg: "#141038", color: "#A78BFA" },
  { slug: "premiere-pro", name: "Premiere Pro", bg: "#240F2E", color: "#FF4820" },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenShowreel,
  themeMode,
  onToggleTheme,
}) => {
  const [showTools, setShowTools] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const isDark = themeMode === "dark";

  useEffect(() => {
    const id = window.setInterval(() => {
      setShowTools((prev) => !prev);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F4]/90 dark:bg-[#0D0E12]/90 backdrop-blur-md border-b border-[#111215]/8 dark:border-white/12 transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Clean Brand Wordmark (top nav menu removed — navigation lives in bottom dock) */}
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="font-display text-2xl sm:text-[26px] tracking-[-0.04em] text-[#111215] dark:text-[#FAF8F4] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4820]"
        >
          <span>spikey</span>
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rounded-full transition-colors duration-300 translate-y-[1px]"
            style={{ backgroundColor: "var(--accent-primary)" }}
          />
        </button>

        {/* Right Controls: Theme Mode Switcher + Compact Studio Stack Pill */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="h-10 px-3 rounded-xl border border-[#111215]/16 dark:border-white/18 bg-white dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] hover:border-[#111215]/50 dark:hover:border-[#C8F542] hover:bg-[var(--accent-highlight)] dark:hover:bg-[#C8F542] dark:hover:text-[#111215] shadow-[0_2px_10px_rgba(17,18,21,0.04)] transition-colors cursor-pointer inline-flex items-center gap-1.5 font-mono-ui text-[10px] font-bold uppercase tracking-wider"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTools((prev) => !prev)}
            onDoubleClick={onOpenShowreel}
            title="Click to toggle studio stack"
            className="rounded-xl border border-[#111215]/14 dark:border-white/18 bg-white dark:bg-[#171A23] px-3.5 py-2 shadow-[0_2px_10px_rgba(17,18,21,0.04)] hover:border-[#111215]/40 dark:hover:border-white/35 transition-all cursor-pointer flex items-center gap-3 min-w-[172px] sm:min-w-[220px] justify-between"
          >
            {!showTools ? (
              <>
                <span
                  className="w-6 h-6 rounded-md border border-[#111215] flex items-center justify-center font-mono-ui text-[11px] font-bold text-[#111215] shrink-0 transition-colors duration-300"
                  style={{ backgroundColor: "var(--accent-highlight)" }}
                >
                  S
                </span>
                <div className="text-left leading-tight">
                  <div className="font-mono-ui text-[11px] font-semibold text-[#111215] dark:text-[#FAF8F4]">
                    spikey.portfolio
                  </div>
                  <div className="font-mono-ui text-[9px] uppercase tracking-[0.12em] text-[#5A5D66] dark:text-[#A4A8B4]">
                    STUDIO · 2026
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {TOOL_BADGES.map((tool) => (
                    <span
                      key={tool.slug}
                      className="w-6 h-6 rounded-md flex items-center justify-center border border-[#111215]/15 dark:border-white/15"
                      style={{ backgroundColor: tool.bg }}
                    >
                      <ToolTileIcon
                        slug={tool.slug}
                        name={tool.name}
                        size={22}
                        active
                        accentColor={tool.color}
                      />
                    </span>
                  ))}
                </div>
                <span className="font-mono-ui text-[9px] font-bold uppercase tracking-wider text-[#111215] dark:text-[#FAF8F4] whitespace-nowrap">
                  LIVE STACK
                </span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Scroll-linked progress bar */}
      <motion.div
        aria-hidden="true"
        className="h-[2.5px] w-full origin-left"
        style={{
          scaleX,
          background:
            "linear-gradient(90deg, var(--accent-primary), var(--accent-highlight), var(--accent-secondary))",
        }}
      />
    </header>
  );
};
