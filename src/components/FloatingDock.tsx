import React from "react";
import { Home, Smile, Briefcase, Sparkles, ArrowRight } from "lucide-react";
import { RoutePath } from "./Navbar";

interface FloatingDockProps {
  activePath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onOpenCollaborate: () => void;
}

const DOCK_ITEMS: { label: string; path: RoutePath; icon: React.ReactNode }[] = [
  { label: "Home", path: "/", icon: <Home className="w-4 h-4" /> },
  { label: "About", path: "/about", icon: <Smile className="w-4 h-4" /> },
  { label: "Work", path: "/projects", icon: <Briefcase className="w-4 h-4" /> },
  { label: "Playground", path: "/playground", icon: <Sparkles className="w-4 h-4" /> },
];

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activePath,
  onNavigate,
  onOpenCollaborate,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-3 w-full max-w-fit pointer-events-none">
      <nav
        aria-label="Floating studio navigation"
        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-2xl bg-[#111111]/95 backdrop-blur-md border border-white/12 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
      >
        {DOCK_ITEMS.map((item) => {
          const isActive = activePath === item.path;
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              aria-current={isActive ? "page" : undefined}
              className={`min-w-[62px] sm:min-w-[70px] px-2.5 py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF35B] ${
                isActive
                  ? "bg-[#DDF35B] text-[#0F0F0F] font-semibold"
                  : "bg-[#1D1D1D] text-white/80 hover:bg-[#2A2A2A] hover:text-white"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenCollaborate}
          className="ml-0.5 h-[52px] px-4 sm:px-5 rounded-xl bg-[#FF4D9D] hover:bg-[#FFC9E2] text-[#0F0F0F] font-semibold text-xs sm:text-sm inline-flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>Say hello</span>
          <span className="w-6 h-6 rounded-full bg-[#0F0F0F] text-white flex items-center justify-center">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </nav>
    </div>
  );
};
