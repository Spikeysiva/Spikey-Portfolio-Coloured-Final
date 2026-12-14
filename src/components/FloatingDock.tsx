import React from "react";
import { Home, Smile, Briefcase, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { RoutePath } from "./Navbar";

interface FloatingDockProps {
  activePath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onOpenCollaborate: () => void;
}

const DOCK_ITEMS: { label: string; shortLabel: string; path: RoutePath; icon: React.ReactNode }[] = [
  { label: "Home", shortLabel: "Home", path: "/", icon: <Home className="w-4 h-4" /> },
  { label: "About", shortLabel: "About", path: "/about", icon: <Smile className="w-4 h-4" /> },
  { label: "Work", shortLabel: "Work", path: "/projects", icon: <Briefcase className="w-4 h-4" /> },
  { label: "Playground", shortLabel: "Play", path: "/playground", icon: <Sparkles className="w-4 h-4" /> },
];

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activePath,
  onNavigate,
  onOpenCollaborate,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-3 w-full max-w-fit pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 rounded-full border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7]/95 dark:bg-[#171A23]/95 backdrop-blur-md p-1.5 shadow-[5px_5px_0_#111215] dark:shadow-[5px_5px_0_var(--accent-highlight)] transition-colors duration-200">
        {/* Tactile Bottom Route Switcher Matching Website Paper & Border Style */}
        <nav aria-label="Bottom studio menu" className="flex items-center gap-1">
          {DOCK_ITEMS.map((item) => {
            const isActive = item.path === activePath;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigate(item.path)}
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
                className={`relative px-3 sm:px-4 py-2 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isActive
                    ? "text-[#111215]"
                    : "text-[#5A5D66] dark:text-[#A4A8B4] hover:text-[#111215] dark:hover:text-[#FAF8F4]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="bottom-dock-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-[1.5px] border-[#111215] shadow-[2px_2px_0_#111215] transition-colors duration-300"
                    style={{ backgroundColor: "var(--accent-highlight)" }}
                  />
                )}
                <span className="relative z-10">{item.icon}</span>
                <span className="relative z-10 hidden sm:inline">{item.label}</span>
                <span className="relative z-10 sm:hidden">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Subtle Divider */}
        <span
          aria-hidden="true"
          className="w-[1.5px] h-6 bg-[#111215]/15 dark:bg-white/15 shrink-0"
        />

        {/* Say hello CTA matching studio Atmosphere button */}
        <button
          type="button"
          onClick={onOpenCollaborate}
          className="px-3.5 sm:px-4 py-2 rounded-full border-[1.5px] border-[#111215] dark:border-white/20 font-semibold text-xs inline-flex items-center gap-2 shadow-[2px_2px_0_#111215] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          style={{
            backgroundColor: "var(--accent-primary)",
            color: "var(--accent-on-primary)",
          }}
        >
          <span className="hidden sm:inline">Say hello</span>
          <span className="sm:hidden">Hello</span>
          <span className="w-5 h-5 rounded-full bg-[#111215] text-[#FFFDF7] flex items-center justify-center">
            <ArrowRight className="w-3 h-3" />
          </span>
        </button>
      </div>
    </div>
  );
};
