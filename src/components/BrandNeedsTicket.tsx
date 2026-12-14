import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { SERVICE_CATEGORIES, ServiceCategory } from "../data/portfolioData";
import { playFlip } from "../utils/sound";

interface BrandNeedsTicketProps {
  onSelectService: (service: string) => void;
}

const SERVICE_STRIPS: ReadonlyArray<{ label: string; category: ServiceCategory }> =
  SERVICE_CATEGORIES.map((category) => ({
    label: category.toUpperCase(),
    category,
  }));

export const BrandNeedsTicket: React.FC<BrandNeedsTicketProps> = ({
  onSelectService,
}) => {
  const [tornIdx, setTornIdx] = useState<number>(SERVICE_STRIPS.length - 1);

  const selectedStrip =
    SERVICE_STRIPS[tornIdx] ?? SERVICE_STRIPS[SERVICE_STRIPS.length - 1];

  return (
    <section
      className="w-full bg-studio-dots py-12 lg:py-20 px-5 sm:px-8 lg:px-12 overflow-x-clip"
      aria-label="Take what your brand needs service ticket"
    >
      <div className="max-w-[1040px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Upper Ticket Body */}
          <div className="relative rounded-t-[28px] bg-[#FFFDF7] dark:bg-[#171A23] border-2 border-[#111215] dark:border-white/25 border-b-0 px-6 sm:px-12 pt-8 sm:pt-11 pb-8 sm:pb-10 shadow-[0_22px_54px_rgba(17,18,21,0.08)] transition-colors duration-200">
            {/* Right Edge Semicircular Thumb Punch Cutout */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -right-[2px] top-1/2 -translate-y-1/2 w-5 h-10 rounded-l-full bg-[#FAF8F4] dark:bg-[#0D0E12] border-2 border-r-0 border-[#111215] dark:border-white/25"
            />

            {/* Top Split Metadata Row */}
            <div className="flex flex-wrap items-start justify-between gap-6 font-mono-ui text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4]">
              <div>
                <div className="leading-[1.65]">
                  LOGO &amp; BRANDING
                  <br />
                  BROCHURES &amp; PACKAGING
                  <br />
                  VIDEO &amp; 2D MOTION
                  <br />
                  PRODUCT &amp; ILLUSTRATION
                </div>
                <span
                  aria-hidden="true"
                  className="inline-block mt-2.5 w-10 h-[3px] transition-colors duration-300"
                  style={{ backgroundColor: "var(--accent-highlight)" }}
                />
              </div>

              <div className="sm:text-right">
                <div className="leading-[1.65]">
                  {SERVICE_STRIPS.length} SERVICES
                  <br />
                  CRAFTED TO ORDER
                  <br />
                  CHENNAI · WORLDWIDE
                </div>
                <span
                  aria-hidden="true"
                  className="inline-block mt-2.5 w-10 h-[3px] transition-colors duration-300"
                  style={{ backgroundColor: "var(--accent-highlight)" }}
                />
              </div>
            </div>

            {/* Bold Condensed Headline */}
            <h2 className="font-display font-extrabold uppercase text-[#111215] dark:text-[#FAF8F4] tracking-[-0.04em] leading-[0.92] text-4xl sm:text-6xl lg:text-[72px] mt-8 sm:mt-10 select-none">
              TAKE WHAT
              <br />
              YOUR BRAND
              <br />
              <span
                className="inline-block px-2 sm:px-3 py-0.5 -mx-1 text-[#111215] transition-colors duration-300"
                style={{ backgroundColor: "var(--accent-highlight)" }}
              >
                NEEDS
              </span>
            </h2>
          </div>

          {/* Perforated Tear Line */}
          <div className="relative h-0 flex items-center justify-between z-20">
            <div className="w-full border-t-2 border-dashed border-[#111215]/60 dark:border-white/30" />
          </div>

          {/* 11 Interactive Perforated Tear-Off Strips */}
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:flex lg:items-stretch gap-0">
            {SERVICE_STRIPS.map((strip, idx) => {
              const isTorn = tornIdx === idx;
              return (
                <motion.button
                  key={strip.label}
                  type="button"
                  data-sound-custom="true"
                  onClick={() => {
                    playFlip();
                    setTornIdx(idx);
                  }}
                  animate={
                    isTorn
                      ? { y: 12, rotate: -5, scale: 1.02 }
                      : { y: 0, rotate: 0, scale: 1 }
                  }
                  whileHover={isTorn ? { y: 14, rotate: -6 } : { y: 5, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  aria-pressed={isTorn}
                  className={`lg:flex-1 relative h-[164px] sm:h-[196px] flex items-center justify-center cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4820] rounded-b-2xl border-2 border-[#111215] dark:border-white/25 ${
                    idx > 0 ? "-ml-[2px]" : ""
                  } ${
                    isTorn
                      ? "z-30 shadow-[4px_10px_22px_rgba(17,18,21,0.18)] text-[#111215]"
                      : "bg-[#FFFDF7] dark:bg-[#171A23] hover:bg-[#FAF8F4] dark:hover:bg-[#1F2330] text-[#111215] dark:text-[#FAF8F4] z-10"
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

                  <span
                    className="font-mono-ui font-bold text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.11em] whitespace-nowrap"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {strip.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Action Bar Connecting Torn Tab Directly to Collaborate Modal */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-1">
          <div className="font-mono-ui text-[11px] uppercase tracking-[0.12em] text-[#5A5D66] dark:text-[#A4A8B4]">
            SELECTED SERVICE:{" "}
            <span className="font-bold text-[#111215] dark:text-[#FAF8F4]">
              {selectedStrip.label}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectService(selectedStrip.category)}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[#C8F542] text-[#FFFDF7] dark:text-[#111215] text-xs font-semibold pl-5 pr-2 py-2 shadow-[0_10px_24px_rgba(17,18,21,0.14)] transition-all hover:-translate-y-0.5 cursor-pointer"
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
