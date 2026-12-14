import React, { useEffect, useState } from "react";
import { ToolTileIcon } from "./ToolLogos";

export type RoutePath = "/" | "/about" | "/projects" | "/playground";

interface NavbarProps {
  activePath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onOpenShowreel: () => void;
}

const TOOL_BADGES = [
  { slug: "illustrator", name: "Illustrator", bg: "#2B1805", color: "#FF9A00" },
  { slug: "photoshop", name: "Photoshop", bg: "#091B30", color: "#38BDF8" },
  { slug: "after-effects", name: "After Effects", bg: "#141038", color: "#A78BFA" },
  { slug: "premiere-pro", name: "Premiere Pro", bg: "#240F2E", color: "#FF4D9D" },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenShowreel,
}) => {
  const [showTools, setShowTools] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setShowTools((prev) => !prev);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="w-full bg-[#FFF4F7]/90 backdrop-blur-sm border-b border-[#0F0F0F]/8">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Left Wordmark matching mavvi✳ */}
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="font-display text-2xl sm:text-[26px] tracking-[-0.04em] text-[#0F0F0F] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
        >
          <span>spikey</span>
          <span className="text-[#0F0F0F] font-normal text-xl">✳</span>
        </button>

        {/* Right Interactive Flipping Toolkit Badge matching video top-right card */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowTools((prev) => !prev)}
            onDoubleClick={onOpenShowreel}
            title="Click to flip studio card"
            className="rounded-xl border border-[#0F0F0F]/20 bg-white px-3.5 py-2 shadow-[0_2px_8px_rgba(15,15,15,0.04)] hover:border-[#0F0F0F] transition-all cursor-pointer flex items-center gap-3 min-w-[210px] sm:min-w-[238px] justify-between"
          >
            {!showTools ? (
              <>
                <span className="w-6 h-6 rounded-md bg-[#DDF35B] border border-[#0F0F0F] flex items-center justify-center font-mono-ui text-[11px] font-bold text-[#0F0F0F] shrink-0">
                  S
                </span>
                <div className="text-left leading-tight">
                  <div className="font-mono-ui text-[11px] font-semibold text-[#0F0F0F]">
                    spikey.portfolio
                  </div>
                  <div className="font-mono-ui text-[9px] uppercase tracking-[0.12em] text-[#827C78]">
                    INDEPENDENT DESIGN / 2026
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {TOOL_BADGES.map((tool) => (
                    <span
                      key={tool.slug}
                      className="w-6 h-6 rounded-md flex items-center justify-center border border-[#0F0F0F]/15"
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
                <span className="font-mono-ui text-[9px] font-bold uppercase tracking-wider text-[#0F0F0F] whitespace-nowrap">
                  ✳ TOOLKIT
                </span>
              </div>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
