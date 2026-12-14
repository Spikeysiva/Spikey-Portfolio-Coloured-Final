import React, { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { ABOUT_SERVICES } from "../data/portfolioData";

interface ProcessSectionProps {
  onCollaborate: () => void;
}

const ZIGZAG_STYLES = [
  { cardBg: "#FFC9E2", badgeBg: "#FF4D9D", badgeInk: "#FFFFFF", art: "discover" as const },
  { cardBg: "#DDF35B", badgeBg: "#0F0F0F", badgeInk: "#DDF35B", art: "design" as const },
  { cardBg: "#A9E6FF", badgeBg: "#0F0F0F", badgeInk: "#A9E6FF", art: "interact" as const },
  { cardBg: "#FF4D9D", badgeBg: "#DDF35B", badgeInk: "#0F0F0F", art: "build" as const },
];

const ZIGZAG_PATH_D =
  "M 230 115 C 460 115, 680 235, 770 370 C 830 465, 310 510, 230 630 C 170 725, 650 770, 770 885";

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onCollaborate }) => {
  const [notesGrouped, setNotesGrouped] = useState(false);
  const [frameSelected, setFrameSelected] = useState(true);
  const [testRunState, setTestRunState] = useState<"idle" | "running" | "passed">("idle");
  const [buildShipped, setBuildShipped] = useState(false);

  const zigzagRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: zigzagRef,
    offset: ["start 78%", "end 62%"],
  });
  const pathProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const handleRunTest = () => {
    if (testRunState === "running") return;
    setTestRunState("running");
    window.setTimeout(() => {
      setTestRunState("passed");
    }, 650);
  };

  return (
    <>
      {/* Expertise Connected Zigzag Flow (video 00:25-00:28) */}
      <section
        className="w-full bg-studio-dots py-16 lg:py-24 overflow-x-clip"
        aria-label="Expertise"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Split Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
          >
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0F0F0F]/15 bg-white px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]">
                <span className="text-[#FF4D9D]" aria-hidden="true">
                  ✳
                </span>
                <span>EXPERTISE</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] tracking-[-0.04em] leading-[1.04] text-[#0F0F0F] mt-4">
                Ideas into
                <br />
                <motion.span
                  initial={{ scale: 0.92, rotate: -1.5 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ type: "spring", stiffness: 250, damping: 18, delay: 0.12 }}
                  className="relative inline-block rounded-2xl bg-[#DDF35B] border-2 border-[#0F0F0F] px-3.5 py-0.5 mt-1 shadow-[4px_4px_0_#0F0F0F]"
                >
                  experiences.
                </motion.span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] text-[#6E6767] leading-relaxed">
                From the first question to the final interaction, I connect design thinking with
                hands-on execution.
              </p>
            </div>
          </motion.div>

          {/* Connected 01–04 Zigzag Cards with Scroll-Drawn Pink S-Curve */}
          <div ref={zigzagRef} className="relative space-y-12 lg:space-y-16">
            {/* Desktop Scroll-Animated Curved Pink Connector Path */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
            >
              {/* Soft guide curve */}
              <path
                d={ZIGZAG_PATH_D}
                fill="none"
                stroke="#FF4D9D"
                strokeOpacity="0.18"
                strokeWidth="3"
                strokeDasharray="7 7"
                vectorEffect="non-scaling-stroke"
              />
              {/* Scroll-drawn active solid hot-pink path */}
              <motion.path
                d={ZIGZAG_PATH_D}
                fill="none"
                stroke="#FF4D9D"
                strokeWidth="3.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: pathProgress }}
              />
            </svg>

            {ABOUT_SERVICES.map((srv, idx) => {
              const style = ZIGZAG_STYLES[idx % ZIGZAG_STYLES.length];
              const cardFirst = idx % 2 === 0;

              const artCard = (
                <motion.div
                  initial={{ opacity: 0, x: cardFirst ? -28 : 28, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, rotate: cardFirst ? -0.6 : 0.6 }}
                  className="relative rounded-3xl border-2 border-[#0F0F0F] p-5 sm:p-6 shadow-[5px_5px_0_#0F0F0F] min-h-[178px] flex flex-col justify-between"
                  style={{ backgroundColor: style.cardBg }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-md px-2.5 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: style.badgeBg, color: style.badgeInk }}
                    >
                      {srv.tag}
                    </span>
                    <span className="font-mono-ui text-[11px] font-bold text-[#0F0F0F] tabular-nums">
                      {srv.num}
                    </span>
                  </div>

                  {/* Mini domain-specific animated visual matching video 00:25-00:27 */}
                  {style.art === "discover" && (
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      <motion.span
                        whileInView={{ y: [6, 0], opacity: [0, 1] }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, duration: 0.35 }}
                        className="rounded-lg bg-white border border-[#0F0F0F] px-2.5 py-1.5 font-mono-ui text-[10px] font-semibold"
                      >
                        USER NEEDS
                      </motion.span>
                      <motion.span
                        whileInView={{ y: [6, 0], opacity: [0, 1] }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.28, duration: 0.35 }}
                        className="rounded-lg bg-[#DDF35B] border border-[#0F0F0F] px-2.5 py-1.5 font-mono-ui text-[10px] font-semibold"
                      >
                        CLEAR DIRECTION ↗
                      </motion.span>
                    </div>
                  )}

                  {style.art === "design" && (
                    <div className="mt-4 rounded-xl bg-white border border-[#0F0F0F] p-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-ui text-[10px] font-bold text-[#0F0F0F]">
                          BRAND GRID · 12-COL
                        </span>
                      </div>
                      <motion.span
                        whileInView={{ scale: [0.6, 1.15, 1] }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="w-5 h-5 rounded-full bg-[#FF4D9D] border border-[#0F0F0F] shrink-0"
                      />
                    </div>
                  )}

                  {style.art === "interact" && (
                    <div className="mt-4 rounded-xl bg-white border border-[#0F0F0F] p-3 flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#DDF35B] border border-[#0F0F0F] flex items-center justify-center text-xs font-bold shrink-0">
                        ▶
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-[#0F0F0F]/10 overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: "left" }}
                          className="w-3/4 h-full bg-[#FF4D9D]"
                        />
                      </div>
                    </div>
                  )}

                  {style.art === "build" && (
                    <div className="mt-4 rounded-xl bg-[#0F0F0F] text-[#DDF35B] border border-[#0F0F0F] px-3 py-2.5 font-mono-ui text-xs flex items-center justify-between">
                      <span>&lt;spikey.tsx /&gt;</span>
                      <span className="text-[#A9E6FF] tabular-nums">100%</span>
                    </div>
                  )}
                </motion.div>
              );

              const textBlock = (
                <motion.div
                  initial={{ opacity: 0, x: cardFirst ? 28 : -28, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="p-2 sm:p-4 flex flex-col justify-center bg-[#FFF4F7]/85 rounded-2xl backdrop-blur-[2px]"
                >
                  <div className="flex items-center gap-2 font-mono-ui text-[11px] uppercase tracking-[0.14em] text-[#FF4D9D]">
                    <span className="font-bold tabular-nums">{srv.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>{srv.tag}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#0F0F0F] mt-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm font-medium text-[#0F0F0F]/80 mt-1">{srv.subtitle}</p>
                  <p className="text-xs sm:text-sm text-[#6E6767] leading-relaxed mt-2">
                    {srv.desc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#0F0F0F]/12 font-mono-ui text-[11px] text-[#827C78]">
                    {srv.points}
                  </div>
                </motion.div>
              );

              return (
                <div
                  key={srv.num}
                  className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-5">{cardFirst ? artCard : textBlock}</div>
                  <div className="hidden lg:flex lg:col-span-2 justify-center">
                    <motion.span
                      initial={{ scale: 0.7, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className="w-8 h-8 rounded-full bg-white border-2 border-[#0F0F0F] font-mono-ui text-[11px] font-bold text-[#0F0F0F] flex items-center justify-center shadow-[2px_2px_0_#FF4D9D] tabular-nums"
                    >
                      {srv.num}
                    </motion.span>
                  </div>
                  <div className="lg:col-span-5">{cardFirst ? textBlock : artCard}</div>
                </div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45 }}
            className="mt-14 flex justify-center"
          >
            <button
              type="button"
              onClick={onCollaborate}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#FF4D9D] hover:bg-[#0F0F0F] text-[#0F0F0F] hover:text-[#FFFBF5] border-2 border-[#0F0F0F] font-bold text-sm px-6 py-3 shadow-[4px_4px_0_#0F0F0F] transition-colors cursor-pointer"
            >
              <span>Let&apos;s work together</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Design Process 4-Column Interactive Cards matching Screenshot 2 */}
      <section
        className="w-full bg-studio-dots py-16 lg:py-24 border-t border-[#0F0F0F]/8 overflow-x-clip"
        aria-label="Design Process"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Top Header matching Screenshot 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8"
          >
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0F0F0F] bg-white px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F] shadow-[2px_2px_0_#FF4D9D]">
                <span className="w-4 h-4 rounded-full bg-[#FF4D9D] text-[#0F0F0F] flex items-center justify-center text-[9px] font-bold">
                  ✳
                </span>
                <span>DESIGN PROCESS</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-[#0F0F0F] tracking-[-0.04em] leading-[1.02] mt-4">
                Good work starts
                <br />
                <span className="inline-block rounded-2xl bg-[#FFC9E2] border-2 border-[#0F0F0F] px-4 py-1 -rotate-[1.5deg] shadow-[4px_4px_0_#0F0F0F] mt-1.5">
                  with a plan.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pb-2">
              <p className="text-sm sm:text-[15px] text-[#3F3A38] leading-relaxed max-w-[38ch] lg:ml-auto">
                From understanding the problem to shipping the details, here&apos;s how I turn an
                idea into something useful.
              </p>
            </div>
          </motion.div>

          {/* Sub Meta Row & Divider */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0F0F0F]/12 mb-10 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]">
            <span>✳ DESIGN WORKFLOW / 01—04</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F0F0F] bg-white px-3.5 py-1 text-[10px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0F0F0F]" aria-hidden="true" />
              <span>FROM IDEA TO LAUNCH</span>
            </span>
          </div>

          {/* 4 Tactile Interactive Cards with Diagonal Pink Connector Behind */}
          <div className="relative">
            {/* Diagonal Pink Connector SVG behind cards on desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-x-10 top-12 bottom-12 w-[calc(100%-5rem)] h-[calc(100%-6rem)] z-0"
            >
              <line
                x1="120"
                y1="70"
                x2="880"
                y2="250"
                stroke="#FF4D9D"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* 01 / DISCOVER — Soft Pink Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0 }}
                className="rounded-[24px] border-2 border-[#0F0F0F] bg-[#FFC9E2] text-[#0F0F0F] p-5 sm:p-6 shadow-[4px_4px_0_#0F0F0F] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    01 / DISCOVER
                  </div>

                  {/* Interactive Illustration: 2 Overlapping Notes */}
                  <div
                    onClick={() => setNotesGrouped((g) => !g)}
                    className="h-28 flex items-center justify-center gap-1 cursor-pointer select-none"
                  >
                    <motion.div
                      animate={
                        notesGrouped
                          ? { rotate: 0, x: 4, y: 0 }
                          : { rotate: -7, x: 2, y: 2 }
                      }
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className="w-20 h-20 rounded-xl bg-white border-2 border-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F] p-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="h-1 w-full bg-[#0F0F0F] rounded-full" />
                        <div className="h-1 w-4/5 bg-[#0F0F0F] rounded-full" />
                        <div className="h-1 w-3/5 bg-[#0F0F0F] rounded-full" />
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D9D]" />
                    </motion.div>

                    <motion.div
                      animate={
                        notesGrouped
                          ? { rotate: 0, x: -4, y: 0 }
                          : { rotate: 6, x: -2, y: -2 }
                      }
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className="w-20 h-20 rounded-xl bg-[#DDF35B] border-2 border-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F] p-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="h-1 w-full bg-[#0F0F0F] rounded-full" />
                        <div className="h-1 w-4/5 bg-[#0F0F0F] rounded-full" />
                        <div className="h-1 w-3/4 bg-[#0F0F0F] rounded-full" />
                      </div>
                      <span className="text-[11px] font-bold leading-none">✓</span>
                    </motion.div>
                  </div>

                  <div className="mt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setNotesGrouped((g) => !g)}
                      className={`rounded-full border-[1.5px] border-[#0F0F0F] px-3.5 py-1 font-mono-ui text-[10px] font-semibold shadow-[1.5px_1.5px_0_#0F0F0F] transition-colors cursor-pointer ${
                        notesGrouped ? "bg-[#DDF35B]" : "bg-white hover:bg-[#DDF35B]"
                      }`}
                    >
                      {notesGrouped ? "✓ Notes grouped" : "Group notes ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-[#0F0F0F] mt-5">Discover first</h3>
                  <p className="text-xs text-[#2B2726] mt-2 leading-relaxed">
                    Understand people, pain points and the problem worth solving.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#0F0F0F]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Research
                  </span>
                  <span className="rounded-full border border-[#0F0F0F]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    User journeys
                  </span>
                </div>
              </motion.div>

              {/* 02 / DESIGN — Acid Lime Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-[24px] border-2 border-[#0F0F0F] bg-[#DDF35B] text-[#0F0F0F] p-5 sm:p-6 shadow-[4px_4px_0_#0F0F0F] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    02 / DESIGN
                  </div>

                  {/* Interactive Illustration: Browser Frame + Clicking Pink Cursor */}
                  <div
                    onClick={() => setFrameSelected((s) => !s)}
                    className="h-28 flex items-center justify-center cursor-pointer select-none"
                  >
                    <motion.div
                      animate={frameSelected ? { rotate: -3, scale: 1 } : { rotate: 0, scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className="relative w-36 h-22 rounded-xl bg-white border-2 border-[#0F0F0F] shadow-[3px_3px_0_#0F0F0F] p-2 flex flex-col justify-between"
                    >
                      <div className="h-1.5 border-b border-[#0F0F0F] -mx-2 px-2 pb-1 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-[#0F0F0F]" />
                        <span className="w-1 h-1 rounded-full bg-[#0F0F0F]" />
                      </div>
                      <div className="grid grid-cols-12 gap-1.5 items-stretch flex-1 pt-1.5">
                        <div className="col-span-3 space-y-1 pt-0.5">
                          <div className="h-0.5 w-full bg-[#0F0F0F] rounded-full" />
                          <div className="h-0.5 w-3/4 bg-[#0F0F0F] rounded-full" />
                          <div className="h-0.5 w-4/5 bg-[#0F0F0F] rounded-full" />
                        </div>
                        <div className="col-span-9 flex flex-col gap-1">
                          <motion.div
                            animate={{
                              backgroundColor: frameSelected ? "#8BD8FF" : "#F3F4F6",
                              borderColor: frameSelected ? "#0F0F0F" : "#9CA3AF",
                            }}
                            className="h-7 rounded border-[1.5px]"
                          />
                          <div className="grid grid-cols-2 gap-1 flex-1">
                            <div className="rounded bg-[#FF4D9D]" />
                            <div className="rounded bg-[#DDF35B]" />
                          </div>
                        </div>
                      </div>

                      {/* Hot-Pink Pointer Arrow */}
                      <motion.svg
                        viewBox="0 0 24 24"
                        animate={
                          frameSelected ? { x: 0, y: 0, scale: 1 } : { x: -8, y: -4, scale: 0.9 }
                        }
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        className="absolute -bottom-2 right-3 w-6 h-6 drop-shadow-sm"
                      >
                        <path
                          d="M5 3 L19 12 L12 14 L9 21 Z"
                          fill="#FF4D9D"
                          stroke="#0F0F0F"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </motion.svg>
                    </motion.div>
                  </div>

                  <div className="mt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setFrameSelected((s) => !s)}
                      className={`rounded-full border-[1.5px] border-[#0F0F0F] px-3.5 py-1 font-mono-ui text-[10px] font-semibold shadow-[1.5px_1.5px_0_#0F0F0F] transition-colors cursor-pointer ${
                        frameSelected ? "bg-[#DDF35B]" : "bg-white hover:bg-[#FFC9E2]"
                      }`}
                    >
                      {frameSelected ? "✓ Frame selected" : "Select frame ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-[#0F0F0F] mt-5">
                    Design with intent
                  </h3>
                  <p className="text-xs text-[#2B2726] mt-2 leading-relaxed">
                    Turn insights into clear flows, interfaces and a cohesive visual language.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#0F0F0F]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Wireframes
                  </span>
                  <span className="rounded-full border border-[#0F0F0F]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    UI system
                  </span>
                </div>
              </motion.div>

              {/* 03 / VALIDATE — Sky Cyan Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="rounded-[24px] border-2 border-[#0F0F0F] bg-[#9EE3FF] text-[#0F0F0F] p-5 sm:p-6 shadow-[4px_4px_0_#0F0F0F] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    03 / VALIDATE
                  </div>

                  {/* Interactive Illustration: 2 Linked Device Frames + Animated Pink Test Dot */}
                  <div
                    onClick={handleRunTest}
                    className="h-28 flex items-center justify-center gap-3 relative cursor-pointer select-none"
                  >
                    <div className="w-12 h-20 rounded-xl bg-white border-2 border-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F] flex items-center justify-center">
                      <span className="w-7 h-7 rounded-full bg-[#0F0F0F] text-white flex items-center justify-center text-[10px]">
                        ▶
                      </span>
                    </div>

                    {/* Dashed Connector with Pink Traveler Dot */}
                    <div className="relative w-8 h-10 flex items-center justify-center">
                      <svg viewBox="0 0 36 30" className="w-full h-full overflow-visible">
                        <path
                          d="M 0 18 Q 18 2, 36 16"
                          fill="none"
                          stroke="#0F0F0F"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                      </svg>
                      <motion.span
                        animate={
                          testRunState === "running"
                            ? { x: [-14, 0, 14], y: [2, -8, 1], scale: [1, 1.35, 1] }
                            : testRunState === "passed"
                              ? { x: 12, y: 0, scale: 1 }
                              : { x: -4, y: -4, scale: 1 }
                        }
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="absolute w-3 h-3 rounded-full bg-[#FF4D9D] border-[1.5px] border-[#0F0F0F]"
                      />
                    </div>

                    <motion.div
                      animate={
                        testRunState === "passed"
                          ? { scale: [1, 1.1, 1], borderColor: "#0F0F0F" }
                          : { scale: 1 }
                      }
                      className="w-11 h-16 rounded-xl bg-white border-2 border-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F] flex items-center justify-center font-bold"
                    >
                      <span
                        className={
                          testRunState === "passed" ? "text-[#0F0F0F]" : "text-[#9EE3FF]"
                        }
                      >
                        ✓
                      </span>
                    </motion.div>
                  </div>

                  <div className="mt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={handleRunTest}
                      className={`rounded-full border-[1.5px] border-[#0F0F0F] px-3.5 py-1 font-mono-ui text-[10px] font-semibold shadow-[1.5px_1.5px_0_#0F0F0F] transition-colors cursor-pointer ${
                        testRunState === "passed"
                          ? "bg-[#DDF35B]"
                          : "bg-white hover:bg-[#DDF35B]"
                      }`}
                    >
                      {testRunState === "running"
                        ? "Testing..."
                        : testRunState === "passed"
                          ? "✓ Test passed"
                          : "Run test ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-[#0F0F0F] mt-5">Make it work</h3>
                  <p className="text-xs text-[#2B2726] mt-2 leading-relaxed">
                    Prototype, test and refine the experience before committing to a build.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#0F0F0F]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Prototype
                  </span>
                  <span className="rounded-full border border-[#0F0F0F]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Usability
                  </span>
                </div>
              </motion.div>

              {/* 04 / DELIVER — Electric Violet Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="rounded-[24px] border-2 border-[#0F0F0F] bg-[#6838FF] text-white p-5 sm:p-6 shadow-[4px_4px_0_#0F0F0F] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    04 / DELIVER
                  </div>

                  {/* Interactive Illustration: Code Window + Launching Pink Plane */}
                  <div
                    onClick={() => setBuildShipped((s) => !s)}
                    className="h-28 flex items-center justify-center cursor-pointer select-none"
                  >
                    <div className="w-36 h-22 rounded-xl bg-white border-2 border-[#0F0F0F] shadow-[3px_3px_0_#0F0F0F] p-2 flex flex-col justify-between">
                      <div className="flex items-center gap-1 pb-1 border-b border-[#0F0F0F]/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D9D]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DDF35B]" />
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 flex-1 pt-1.5">
                        <div className="rounded bg-[#0F0F0F] text-[#DDF35B] font-mono-ui text-xs font-bold flex items-center justify-center">
                          &lt;/&gt;
                        </div>
                        <div className="rounded bg-[#A9E6FF] border border-[#0F0F0F]/20 flex items-center justify-center overflow-hidden">
                          <motion.svg
                            viewBox="0 0 24 24"
                            animate={
                              buildShipped
                                ? { x: [0, 5, 0], y: [0, -5, 0], scale: 1.12 }
                                : { x: 0, y: 0, scale: 1 }
                            }
                            transition={{ type: "spring", stiffness: 280, damping: 16 }}
                            className="w-5 h-5"
                          >
                            <path
                              d="M4 12 L20 4 L15 20 L11 13 Z"
                              fill="#FF4D9D"
                              stroke="#0F0F0F"
                              strokeWidth="1.6"
                              strokeLinejoin="round"
                            />
                          </motion.svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setBuildShipped((s) => !s)}
                      className={`rounded-full border-[1.5px] border-[#0F0F0F] px-3.5 py-1 font-mono-ui text-[10px] font-semibold text-[#0F0F0F] shadow-[1.5px_1.5px_0_#0F0F0F] transition-colors cursor-pointer ${
                        buildShipped ? "bg-[#DDF35B]" : "bg-white hover:bg-[#DDF35B]"
                      }`}
                    >
                      {buildShipped ? "✓ Build shipped" : "Ship build ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-white mt-5">Ready to ship</h3>
                  <p className="text-xs text-white/85 mt-2 leading-relaxed">
                    Polish the details, document the system and deliver a responsive build.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-white/55 px-2.5 py-0.5 font-mono-ui text-[10px] text-white">
                    Handoff
                  </span>
                  <span className="rounded-full border border-white/55 px-2.5 py-0.5 font-mono-ui text-[10px] text-white">
                    Build
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          <p className="text-center text-xs text-[#3F3A38] mt-8">
            Try the illustrations — each stage has a small interaction.
          </p>
        </div>
      </section>
    </>
  );
};
