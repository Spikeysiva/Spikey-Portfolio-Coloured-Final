import React, { useState } from "react";
import { ArrowRight, Scissors } from "lucide-react";
import { motion } from "motion/react";
import { SERVICE_CATEGORIES, ServiceCategory } from "../data/portfolioData";
import { playFlip } from "../utils/sound";

interface BrandNeedsTicketProps {
  onSelectService: (service: string) => void;
}

const SERVICE_DESCRIPTORS: Record<ServiceCategory, string> = {
  "Logo Design": "Custom wordmarks, emblems & scalable brand symbols",
  "Brand Identity": "Full color palettes, typography & visual brand guidelines",
  "Business Card Design": "Tactile print-ready stationery & foil/spot-UV layouts",
  "Brochures & Pamphlets": "Editorial tri-folds, lookbooks & sharp print grids",
  "Catalog Design": "Multi-page product directories with clean typographic hierarchy",
  "Video Editing": "Tight rhythmic cuts, pacing, sound sync & color grading",
  "2D Animation": "Expressive frame motion, kinetic type & brand loops",
  Illustration: "Bespoke character art, editorial spots & vector storytelling",
  "Packaging Design": "Print-accurate dielines, labels & shelf-stopping boxes",
  "Product Design": "Clean digital UI flows, launch visuals & mockups",
  "Social Media Content": "Scroll-stopping campaign carousels & motion reels",
};

const SERVICE_STRIPS: ReadonlyArray<{
  index: string;
  label: string;
  category: ServiceCategory;
  summary: string;
}> = SERVICE_CATEGORIES.map((category, idx) => ({
  index: String(idx + 1).padStart(2, "0"),
  label: category.toUpperCase(),
  category,
  summary: SERVICE_DESCRIPTORS[category],
}));

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 2, 2];

export const BrandNeedsTicket: React.FC<BrandNeedsTicketProps> = ({
  onSelectService,
}) => {
  const [tornIdx, setTornIdx] = useState<number>(SERVICE_STRIPS.length - 1);

  const selectedStrip =
    SERVICE_STRIPS[tornIdx] ?? SERVICE_STRIPS[SERVICE_STRIPS.length - 1];

  return (
    <section
      className="w-full bg-studio-dots py-14 lg:py-22 px-5 sm:px-8 lg:px-12 overflow-x-clip"
      aria-label="Take what your brand needs service ticket"
    >
      <div className="max-w-[1060px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Upper Studio Service Ticket Body */}
          <div className="relative rounded-t-[30px] bg-[#FFFDF7] dark:bg-[#161923] border-2 border-[#111215] dark:border-white/25 border-b-0 px-6 sm:px-11 pt-7 sm:pt-9 pb-9 sm:pb-11 shadow-[8px_8px_0_#111215] dark:shadow-[8px_8px_0_var(--accent-primary)] transition-colors duration-200 overflow-hidden">
            {/* Subtle Ambient Top-Right Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-35 dark:opacity-15"
              style={{ backgroundColor: "var(--accent-soft)" }}
            />

            {/* Left & Right Semicircular Ticket Punches */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-[2px] top-1/2 -translate-y-1/2 w-5 h-10 rounded-r-full bg-[#FAF8F4] dark:bg-[#0D0E12] border-2 border-l-0 border-[#111215] dark:border-white/25 z-20"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -right-[2px] top-1/2 -translate-y-1/2 w-5 h-10 rounded-l-full bg-[#FAF8F4] dark:bg-[#0D0E12] border-2 border-r-0 border-[#111215] dark:border-white/25 z-20"
            />

            {/* Top Ticket Stub Header + Studio Barcode */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-dashed border-[#111215]/18 dark:border-white/18 font-mono-ui text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-[#5A5D66] dark:text-[#A4A8B4]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-[#111215] dark:text-[#FAF8F4]">
                  ⊕ STUDIO PASS · NO. 011
                </span>
                <span aria-hidden="true">·</span>
                <span>CRAFTED TO ORDER</span>
                <span aria-hidden="true">·</span>
                <span>CHENNAI &amp; WORLDWIDE</span>
              </div>

              {/* Clean Vector Studio Barcode Mark */}
              <div className="flex items-center gap-2.5" aria-hidden="true">
                <div className="flex items-stretch gap-[2px] h-5">
                  {BARCODE_WIDTHS.map((w, i) => (
                    <span
                      key={i}
                      className="bg-[#111215] dark:bg-[#FAF8F4]/80 rounded-[0.5px]"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
                <span className="text-[9.5px] tabular-nums">SPK-2026</span>
              </div>
            </div>

            {/* Main Ticket Split: Bold Headline Left + Interactive Torn-Stub Preview Stamp Right */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-7 sm:mt-9">
              <div className="lg:col-span-7">
                <div
                  className="font-mono-ui text-[10.5px] uppercase tracking-[0.16em] font-bold mb-3 transition-colors duration-300 dark:!text-[var(--accent-highlight)]"
                  style={{ color: "var(--accent-primary)" }}
                >
                  PULL ANY TAB BELOW TO SELECT
                </div>

                <h2 className="font-display font-extrabold uppercase text-[#111215] dark:text-[#FAF8F4] tracking-[-0.04em] leading-[0.9] text-4xl sm:text-6xl lg:text-[68px] select-none">
                  TAKE WHAT
                  <br />
                  YOUR BRAND
                  <br />
                  <span
                    className="inline-block rounded-xl border-2 border-[#111215] px-3 py-0.5 mt-1 text-[#111215] shadow-[4px_4px_0_#111215] transition-colors duration-300"
                    style={{ backgroundColor: "var(--accent-highlight)" }}
                  >
                    NEEDS
                  </span>
                </h2>
              </div>

              {/* Interactive Live Selected-Service Stub Card */}
              <div className="lg:col-span-5">
                <motion.div
                  key={selectedStrip.index}
                  initial={{ opacity: 0.75, y: 4, rotate: 1.5 }}
                  animate={{ opacity: 1, y: 0, rotate: -1.5 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-[#FAF8F4] dark:bg-[#1E222E] p-5 shadow-[5px_5px_0_var(--accent-primary)]"
                >
                  <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
                    <span>ACTIVE TAB · #{selectedStrip.index}</span>
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-[#111215]"
                      style={{ backgroundColor: "var(--accent-highlight)" }}
                    />
                  </div>

                  <div className="font-display text-2xl sm:text-[26px] leading-tight text-[#111215] dark:text-[#FAF8F4] mt-2.5">
                    {selectedStrip.category}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#5A5D66] dark:text-[#A4A8B4] leading-relaxed mt-1.5">
                    {selectedStrip.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-dashed border-[#111215]/15 dark:border-white/15 flex items-center justify-between">
                    <span className="font-mono-ui text-[10px] uppercase tracking-[0.12em] text-[#5A5D66] dark:text-[#A4A8B4]">
                      11 DISCIPLINES
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(selectedStrip.category)}
                      className="inline-flex items-center gap-1.5 font-mono-ui text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#111215] dark:text-[var(--accent-highlight)] hover:underline cursor-pointer"
                    >
                      <span>Start brief</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Perforated Tear Line with Scissors Marker */}
          <div className="relative h-0 flex items-center justify-between z-20">
            <div className="w-full border-t-2 border-dashed border-[#111215]/70 dark:border-white/35" />
            <span
              aria-hidden="true"
              className="absolute left-5 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FAF8F4] dark:bg-[#0D0E12] border border-[#111215]/25 dark:border-white/25 flex items-center justify-center text-[#111215]/70 dark:text-white/70"
            >
              <Scissors className="w-3 h-3" />
            </span>
          </div>

          {/* 11 Interactive Perforated Tear-Off Service Strips */}
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:flex lg:items-stretch gap-0">
            {SERVICE_STRIPS.map((strip, idx) => {
              const isTorn = tornIdx === idx;
              return (
                <div key={strip.label} className="lg:flex-1 relative">
                  {/* Recessed Shadow Behind Pulled Strip */}
                  {isTorn && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute inset-0 rounded-b-2xl bg-[#111215]/12 dark:bg-black/45 border border-dashed border-[#111215]/25 dark:border-white/15"
                    />
                  )}

                  <motion.button
                    type="button"
                    data-sound-custom="true"
                    onClick={() => {
                      playFlip();
                      setTornIdx(idx);
                    }}
                    animate={
                      isTorn
                        ? { y: 15, rotate: -5.5, scale: 1.02 }
                        : { y: 0, rotate: 0, scale: 1 }
                    }
                    whileHover={isTorn ? { y: 17, rotate: -6.5 } : { y: 6, rotate: -1.8 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    aria-pressed={isTorn}
                    className={`w-full relative h-[176px] sm:h-[210px] flex flex-col items-center justify-between pt-4 pb-3.5 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-b-2xl border-2 border-[#111215] dark:border-white/25 ${
                      idx > 0 ? "-ml-[2px]" : ""
                    } ${
                      isTorn
                        ? "z-30 shadow-[6px_12px_0_rgba(17,18,21,0.28)] text-[#111215]"
                        : "bg-[#FFFDF7] dark:bg-[#161923] hover:bg-[#FAF8F4] dark:hover:bg-[#1E222E] text-[#111215] dark:text-[#FAF8F4] z-10"
                    }`}
                    style={{
                      backgroundColor: isTorn ? "var(--accent-highlight)" : undefined,
                      transformOrigin: "top left",
                    }}
                  >
                    {/* Top Semicircular Perforation Notch */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FAF8F4] dark:bg-[#0D0E12] border-2 border-[#111215] dark:border-white/25"
                    />

                    {/* Crisp Index Number */}
                    <span
                      className={`font-mono-ui text-[9px] font-bold tabular-nums tracking-[0.08em] ${
                        isTorn ? "text-[#111215]/75" : "text-[#5A5D66] dark:text-[#A4A8B4]"
                      }`}
                    >
                      {strip.index}
                    </span>

                    {/* Vertical Service Title */}
                    <span
                      className="font-mono-ui font-bold text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.11em] whitespace-nowrap"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {strip.label}
                    </span>

                    {/* Bottom Ticket Grip Dot */}
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full border ${
                        isTorn
                          ? "bg-[#111215] border-[#111215]"
                          : "border-[#111215]/25 dark:border-white/25 bg-transparent"
                      }`}
                    />
                  </motion.button>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Action Bar Connecting Torn Tab Directly to Collaborate Modal */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 px-1">
          <div className="font-mono-ui text-[11px] uppercase tracking-[0.12em] text-[#5A5D66] dark:text-[#A4A8B4]">
            TORN TAB #{selectedStrip.index} <span aria-hidden="true">·</span>{" "}
            <span className="font-bold text-[#111215] dark:text-[#FAF8F4]">
              {selectedStrip.label}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectService(selectedStrip.category)}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[var(--accent-highlight)] text-[#FFFDF7] dark:text-[#111215] text-xs font-semibold pl-5 pr-2 py-2 shadow-[0_10px_24px_rgba(17,18,21,0.14)] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Request {selectedStrip.category}</span>
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--accent-on-primary)",
              }}
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
