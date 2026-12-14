import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ABOUT_SERVICES } from "../data/portfolioData";
import { playClick, playHover } from "../utils/sound";

interface ProcessSectionProps {
  onCollaborate: (service?: string) => void;
}

const ZIGZAG_STYLES = [
  { cardBg: "#FFEBE4", badgeBg: "#FF4820", badgeInk: "#FFFDF7", art: "identity" as const, service: "Brand Identity" },
  { cardBg: "#C8F542", badgeBg: "#111215", badgeInk: "#C8F542", art: "collateral" as const, service: "Catalog Design" },
  { cardBg: "#A9E6FF", badgeBg: "#111215", badgeInk: "#A9E6FF", art: "motion" as const, service: "2D Animation" },
  { cardBg: "#1D4ED8", badgeBg: "#C8F542", badgeInk: "#111215", art: "packaging" as const, service: "Packaging Design" },
];

const RIBBON_UNIT =
  "LOGO DESIGN ✦ BRAND IDENTITY ✦ BUSINESS CARDS ✦ BROCHURES & CATALOGS ✦ VIDEO EDITING ✦ 2D ANIMATION ✦ ILLUSTRATION ✦ PACKAGING & PRODUCT ✦ SOCIAL CONTENT ✦ ";
const RIBBON_TIMELINE_TEXT = `${RIBBON_UNIT}${RIBBON_UNIT}${RIBBON_UNIT}`;

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onCollaborate }) => {
  const prefersReduced = useReducedMotion();
  const [notesGrouped, setNotesGrouped] = useState(false);
  const [frameSelected, setFrameSelected] = useState(true);
  const [testRunState, setTestRunState] = useState<"idle" | "running" | "passed">("idle");
  const [buildShipped, setBuildShipped] = useState(false);
  const [zigzagBox, setZigzagBox] = useState({ w: 1044, h: 960 });
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [ribbonHovered, setRibbonHovered] = useState(false);

  const zigzagRef = useRef<HTMLDivElement>(null);
  const ribbonTextPathRef = useRef<SVGTextPathElement>(null);
  const ribbonSheenRef = useRef<SVGPathElement>(null);
  const ribbonOffsetRef = useRef(-4);
  const sheenOffsetRef = useRef(0);

  useEffect(() => {
    const el = zigzagRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) setZigzagBox({ w, h });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 300, damping: 45 });

  // Continuous 60fps flowing ribbon text + sheen accelerated by scroll velocity
  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const vel = smoothVelocity.get();
    const boost = Math.min(2.8, Math.abs(vel) / 420);
    const dir = vel < -30 ? -1 : 1;

    ribbonOffsetRef.current -= dir * (0.0045 + boost * 0.012) * (delta / 16.67);
    if (ribbonOffsetRef.current <= -33.33) ribbonOffsetRef.current += 33.33;
    if (ribbonOffsetRef.current > 0) ribbonOffsetRef.current -= 33.33;

    if (ribbonTextPathRef.current) {
      ribbonTextPathRef.current.setAttribute(
        "startOffset",
        `${ribbonOffsetRef.current.toFixed(2)}%`
      );
    }

    sheenOffsetRef.current -= dir * (0.55 + boost * 1.4) * (delta / 16.67);
    if (ribbonSheenRef.current) {
      ribbonSheenRef.current.setAttribute(
        "stroke-dashoffset",
        sheenOffsetRef.current.toFixed(1)
      );
    }
  });

  const workflowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: workflowProgress } = useScroll({
    target: workflowRef,
    offset: ["start 88%", "center 55%"],
  });
  const smoothWorkflow = useSpring(workflowProgress, { stiffness: 120, damping: 24 });
  const workflowY = useTransform(smoothWorkflow, [0, 1], [22, 0]);
  const lineScale = useTransform(smoothWorkflow, [0, 1], [0.25, 1]);

  const handleRunTest = () => {
    if (testRunState === "running") return;
    setTestRunState("running");
    window.setTimeout(() => {
      setTestRunState("passed");
    }, 650);
  };

  // Smooth S-curve weaving cleanly across steps 01 -> 02 -> 03 -> 04
  const w = zigzagBox.w;
  const h = zigzagBox.h;
  const xLeft = w * 0.27;
  const xCenter = w * 0.5;
  const xRight = w * 0.73;
  const y1 = h * 0.11;
  const y2 = h * 0.37;
  const y3 = h * 0.63;
  const y4 = h * 0.89;

  const ribbonLineD = [
    `M ${xLeft.toFixed(1)} ${y1.toFixed(1)}`,
    `C ${(xCenter + w * 0.18).toFixed(1)} ${y1.toFixed(1)}, ${xRight.toFixed(1)} ${(y1 + (y2 - y1) * 0.55).toFixed(1)}, ${xRight.toFixed(1)} ${y2.toFixed(1)}`,
    `C ${xRight.toFixed(1)} ${(y2 + (y3 - y2) * 0.5).toFixed(1)}, ${xLeft.toFixed(1)} ${(y2 + (y3 - y2) * 0.5).toFixed(1)}, ${xLeft.toFixed(1)} ${y3.toFixed(1)}`,
    `C ${xLeft.toFixed(1)} ${(y3 + (y4 - y3) * 0.5).toFixed(1)}, ${(xCenter + w * 0.18).toFixed(1)} ${y4.toFixed(1)}, ${xRight.toFixed(1)} ${y4.toFixed(1)}`,
  ].join(" ");

  return (
    <>
      {/* Expertise Section — Clean Header + Interactive Website-Styled Curved Ribbon */}
      <section
        className="w-full bg-studio-dots py-16 lg:py-24 overflow-x-clip"
        aria-label="Expertise"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[600px] mx-auto text-center mb-14"
          >
            <div className="font-mono-ui text-[10px] uppercase tracking-[0.18em] text-[#5A5D66] dark:text-[#A4A8B4] flex items-center justify-center gap-2">
              <span style={{ color: "var(--accent-primary)" }} aria-hidden="true">
                ✳
              </span>
              <span>EXPERTISE &amp; SERVICES</span>
            </div>

            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[58px] tracking-[-0.04em] leading-[1.0] text-[#111215] dark:text-[#FAF8F4] mt-3">
              Ideas into
              <br />
              <motion.span
                initial={{ scale: 0.92, rotate: -1.5 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 250, damping: 18, delay: 0.12 }}
                className="relative inline-block rounded-2xl border-2 border-[#111215] dark:border-white/25 text-[#111215] px-4 py-1 mt-1.5 shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-primary)] transition-colors duration-300"
                style={{ backgroundColor: "var(--accent-highlight)" }}
              >
                experiences.
              </motion.span>
            </h2>

            <p className="mt-4 text-xs sm:text-[15px] text-[#5A5D66] dark:text-[#A4A8B4] leading-relaxed max-w-[46ch] mx-auto">
              From identity systems and packaging to brochures, video editing, and 2D animation—click
              any milestone or stage to explore.
            </p>
          </motion.div>

          {/* Connected 01–04 Zigzag Cards with Interactive Animated Studio Ribbon */}
          <div ref={zigzagRef} className="relative space-y-12 lg:space-y-16">
            {/* Animated Flowing Studio Ribbon S-Line Matched to Website Palette */}
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${w} ${h}`}
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0 overflow-visible"
            >
              <defs>
                <path id="zigzag-ribbon-path" d={ribbonLineD} />
              </defs>

              {/* Offset Studio Shadow matching cards */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke="#111215"
                strokeOpacity="0.22"
                strokeWidth="34"
                strokeLinecap="round"
                transform="translate(3, 5)"
              />

              {/* Crisp Outer Ink Border */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke="#111215"
                strokeWidth="34"
                strokeLinecap="round"
              />

              {/* Tactile Studio Ribbon Fill (switches smoothly on hover/active stage) */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke={ribbonHovered ? "var(--accent-primary)" : "var(--accent-highlight)"}
                strokeWidth="28"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />

              {/* Animated Kinetic Sheen Wave Gliding Inside Ribbon */}
              <path
                ref={ribbonSheenRef}
                d={ribbonLineD}
                fill="none"
                stroke="#FFFDF7"
                strokeOpacity={ribbonHovered ? "0.24" : "0.35"}
                strokeWidth="28"
                strokeDasharray="18 46"
                strokeLinecap="round"
              />

              {/* Continuous + Scroll-Accelerated Studio Typography along the Ribbon */}
              <text
                fill={ribbonHovered ? "#FFFDF7" : "#111215"}
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="800"
                fontSize="11.5"
                letterSpacing="0.12em"
                dominantBaseline="central"
                className="transition-colors duration-300"
              >
                <textPath ref={ribbonTextPathRef} href="#zigzag-ribbon-path" startOffset="-4%">
                  {RIBBON_TIMELINE_TEXT}
                </textPath>
              </text>
            </svg>

            {ABOUT_SERVICES.map((srv, idx) => {
              const style = ZIGZAG_STYLES[idx % ZIGZAG_STYLES.length];
              const cardFirst = idx % 2 === 0;
              const isDarkCard = style.cardBg === "#1D4ED8";
              const isStageActive = activeStageIdx === idx;

              const artCard = (
                <motion.button
                  type="button"
                  onMouseEnter={() => {
                    playHover();
                    setRibbonHovered(true);
                    setActiveStageIdx(idx);
                  }}
                  onMouseLeave={() => setRibbonHovered(false)}
                  onClick={() => {
                    playClick();
                    setActiveStageIdx(idx);
                    onCollaborate(style.service);
                  }}
                  initial={{ opacity: 0, x: cardFirst ? -28 : 28, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, rotate: cardFirst ? -0.6 : 0.6 }}
                  className={`w-full text-left relative rounded-3xl border-2 border-[#111215] p-5 sm:p-6 min-h-[178px] flex flex-col justify-between cursor-pointer transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111215] ${
                    isStageActive
                      ? "shadow-[8px_8px_0_#111215]"
                      : "shadow-[5px_5px_0_#111215]"
                  }`}
                  style={{ backgroundColor: style.cardBg }}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className="rounded-md px-2.5 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: style.badgeBg, color: style.badgeInk }}
                    >
                      {srv.tag}
                    </span>
                    <span
                      className={`font-mono-ui text-[11px] font-bold tabular-nums ${
                        isDarkCard ? "text-[#FFFDF7]" : "text-[#111215]"
                      }`}
                    >
                      {srv.num}
                    </span>
                  </div>

                  {style.art === "identity" && (
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      <span className="rounded-lg bg-white border border-[#111215] px-2.5 py-1.5 font-mono-ui text-[10px] font-semibold text-[#111215]">
                        LOGO DESIGN
                      </span>
                      <span className="rounded-lg bg-[#C8F542] border border-[#111215] px-2.5 py-1.5 font-mono-ui text-[10px] font-semibold text-[#111215]">
                        BRAND &amp; CARDS ↗
                      </span>
                    </div>
                  )}

                  {style.art === "collateral" && (
                    <div className="mt-4 rounded-xl bg-white border border-[#111215] p-3 flex items-center justify-between gap-3 w-full">
                      <span className="font-mono-ui text-[10px] font-bold text-[#111215]">
                        BROCHURES &amp; CATALOGS
                      </span>
                      <span className="w-5 h-5 rounded-full bg-[#FF4820] border border-[#111215] shrink-0" />
                    </div>
                  )}

                  {style.art === "motion" && (
                    <div className="mt-4 rounded-xl bg-white border border-[#111215] p-3 flex items-center gap-3 w-full">
                      <span className="w-7 h-7 rounded-full bg-[#C8F542] border border-[#111215] text-[#111215] flex items-center justify-center text-xs font-bold shrink-0">
                        ▶
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-[#111215]/10 overflow-hidden">
                        <div className="w-3/4 h-full bg-[#FF4820]" />
                      </div>
                    </div>
                  )}

                  {style.art === "packaging" && (
                    <div className="mt-4 rounded-xl bg-[#111215] text-[#C8F542] border border-[#111215] px-3 py-2.5 font-mono-ui text-[11px] flex items-center justify-between w-full">
                      <span>PACKAGING · PRODUCT</span>
                      <span className="text-[#A9E6FF] tabular-nums">ILLUSTRATION</span>
                    </div>
                  )}
                </motion.button>
              );

              const textBlock = (
                <motion.div
                  initial={{ opacity: 0, x: cardFirst ? 28 : -28, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => {
                    setRibbonHovered(true);
                    setActiveStageIdx(idx);
                  }}
                  onMouseLeave={() => setRibbonHovered(false)}
                  className={`p-4 sm:p-5 flex flex-col justify-center bg-[#FFFDF7] dark:bg-[#171A23] rounded-2xl border-2 transition-colors ${
                    isStageActive
                      ? "border-[#111215] dark:border-white/45 shadow-[4px_4px_0_var(--accent-highlight)]"
                      : "border-[#111215]/12 dark:border-white/15"
                  }`}
                >
                  <div
                    className="flex items-center gap-2 font-mono-ui text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    <span className="font-bold tabular-nums">{srv.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>{srv.tag}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] mt-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm font-medium text-[#111215]/80 dark:text-[#E2E4EB] mt-1">
                    {srv.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5A5D66] dark:text-[#A4A8B4] leading-relaxed mt-2">
                    {srv.desc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#111215]/12 dark:border-white/12 font-mono-ui text-[11px] text-[#5A5D66] dark:text-[#A4A8B4]">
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
                    <motion.button
                      type="button"
                      data-sound-custom="true"
                      onMouseEnter={() => {
                        setRibbonHovered(true);
                        setActiveStageIdx(idx);
                      }}
                      onMouseLeave={() => setRibbonHovered(false)}
                      onClick={() => {
                        playClick();
                        setActiveStageIdx(idx);
                      }}
                      aria-label={`Focus stage ${srv.num}: ${srv.title}`}
                      aria-pressed={isStageActive}
                      initial={{ scale: 0.75, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      whileHover={{ scale: 1.15 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className={`w-10 h-10 rounded-full border-2 border-[#111215] dark:border-white/30 font-mono-ui text-xs font-bold flex items-center justify-center cursor-pointer transition-colors tabular-nums ${
                        isStageActive
                          ? "bg-[#111215] text-[var(--accent-highlight)] shadow-[3px_3px_0_var(--accent-primary)]"
                          : "bg-[#FFFDF7] dark:bg-[#1E222E] text-[#111215] dark:text-[#FAF8F4] shadow-[3px_3px_0_#111215] hover:bg-[var(--accent-highlight)] hover:text-[#111215]"
                      }`}
                    >
                      {srv.num}
                    </motion.button>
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
              onClick={() => onCollaborate()}
              className="inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[#C8F542] text-[#FFFDF7] dark:text-[#111215] font-semibold text-sm pl-6 pr-2.5 py-2.5 shadow-[0_10px_24px_rgba(17,18,21,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Let&apos;s work together</span>
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "var(--accent-on-primary)",
                }}
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Design Process 4-Column Interactive Cards */}
      <section
        ref={workflowRef}
        className="w-full bg-studio-dots py-16 lg:py-24 border-t border-[#111215]/8 dark:border-white/10 overflow-x-clip"
        aria-label="Design Process"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Top Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8"
          >
            <div className="lg:col-span-6">
              <div className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4] flex items-center gap-2">
                <span style={{ color: "var(--accent-primary)" }} aria-hidden="true">
                  ✳
                </span>
                <span>DESIGN PROCESS</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-[#111215] dark:text-[#FAF8F4] tracking-[-0.04em] leading-[1.02] mt-3">
                Good work starts
                <br />
                <span
                  className="inline-block rounded-2xl border-2 border-[#111215] dark:border-white/25 text-[#111215] px-4 py-1 -rotate-[1.5deg] shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-highlight)] mt-1.5 transition-colors duration-300"
                  style={{ backgroundColor: "var(--accent-soft)" }}
                >
                  with a plan.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pb-2">
              <p className="text-sm sm:text-[15px] text-[#5A5D66] dark:text-[#A4A8B4] leading-relaxed max-w-[38ch] lg:ml-auto">
                From understanding the brand to delivering production-ready files, here&apos;s how I
                bring ideas to life.
              </p>
            </div>
          </motion.div>

          {/* Sub Meta Row & Divider */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#111215]/12 dark:border-white/12 mb-10 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
            <span>✳ DESIGN WORKFLOW / 01—04</span>
            <span className="inline-flex items-center gap-2 text-[#111215] dark:text-[#FAF8F4] font-medium">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent-primary)" }}
                aria-hidden="true"
              />
              <span>FROM IDEA TO DELIVERY</span>
            </span>
          </div>

          {/* 4 Tactile Interactive Cards with Scroll-Synced Diagonal Connector Behind */}
          <motion.div style={{ y: workflowY }} className="relative">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-x-10 top-12 bottom-12 w-[calc(100%-5rem)] h-[calc(100%-6rem)] z-0"
            >
              <motion.line
                x1="120"
                y1="70"
                x2="880"
                y2="250"
                stroke="var(--accent-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength: lineScale }}
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* 01 / DISCOVER */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0 }}
                className="rounded-[24px] border-2 border-[#111215] bg-[#FFEBE4] text-[#111215] p-5 sm:p-6 shadow-[4px_4px_0_#111215] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    01 / DISCOVER
                  </div>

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
                      className="w-20 h-20 rounded-xl bg-white border-2 border-[#111215] shadow-[2px_2px_0_#111215] p-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="h-1 w-full bg-[#111215] rounded-full" />
                        <div className="h-1 w-4/5 bg-[#111215] rounded-full" />
                        <div className="h-1 w-3/5 bg-[#111215] rounded-full" />
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF4820]" />
                    </motion.div>

                    <motion.div
                      animate={
                        notesGrouped
                          ? { rotate: 0, x: -4, y: 0 }
                          : { rotate: 6, x: -2, y: -2 }
                      }
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className="w-20 h-20 rounded-xl bg-[#C8F542] border-2 border-[#111215] shadow-[2px_2px_0_#111215] p-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="h-1 w-full bg-[#111215] rounded-full" />
                        <div className="h-1 w-4/5 bg-[#111215] rounded-full" />
                        <div className="h-1 w-3/4 bg-[#111215] rounded-full" />
                      </div>
                      <span className="text-[11px] font-bold leading-none">✓</span>
                    </motion.div>
                  </div>

                  <div className="mt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setNotesGrouped((g) => !g)}
                      className={`rounded-full border-[1.5px] border-[#111215] px-3.5 py-1 font-mono-ui text-[10px] font-semibold shadow-[1.5px_1.5px_0_#111215] transition-colors cursor-pointer ${
                        notesGrouped ? "bg-[#C8F542]" : "bg-white hover:bg-[#C8F542]"
                      }`}
                    >
                      {notesGrouped ? "✓ Brief aligned" : "Align brief ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-[#111215] mt-5">Discover first</h3>
                  <p className="text-xs text-[#2B2726] mt-2 leading-relaxed">
                    Understand your brand audience, visual tone, and creative goals.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#111215]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Moodboards
                  </span>
                  <span className="rounded-full border border-[#111215]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Brand audit
                  </span>
                </div>
              </motion.div>

              {/* 02 / CONCEPT */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-[24px] border-2 border-[#111215] bg-[#C8F542] text-[#111215] p-5 sm:p-6 shadow-[4px_4px_0_#111215] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    02 / DESIGN
                  </div>

                  <div
                    onClick={() => setFrameSelected((s) => !s)}
                    className="h-28 flex items-center justify-center cursor-pointer select-none"
                  >
                    <motion.div
                      animate={frameSelected ? { rotate: -3, scale: 1 } : { rotate: 0, scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className="relative w-36 h-22 rounded-xl bg-white border-2 border-[#111215] shadow-[3px_3px_0_#111215] p-2 flex flex-col justify-between"
                    >
                      <div className="h-1.5 border-b border-[#111215] -mx-2 px-2 pb-1 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-[#111215]" />
                        <span className="w-1 h-1 rounded-full bg-[#111215]" />
                      </div>
                      <div className="grid grid-cols-12 gap-1.5 items-stretch flex-1 pt-1.5">
                        <div className="col-span-3 space-y-1 pt-0.5">
                          <div className="h-0.5 w-full bg-[#111215] rounded-full" />
                          <div className="h-0.5 w-3/4 bg-[#111215] rounded-full" />
                          <div className="h-0.5 w-4/5 bg-[#111215] rounded-full" />
                        </div>
                        <div className="col-span-9 flex flex-col gap-1">
                          <motion.div
                            animate={{
                              backgroundColor: frameSelected ? "#8BD8FF" : "#F3F4F6",
                              borderColor: frameSelected ? "#111215" : "#9CA3AF",
                            }}
                            className="h-7 rounded border-[1.5px]"
                          />
                          <div className="grid grid-cols-2 gap-1 flex-1">
                            <div className="rounded bg-[#FF4820]" />
                            <div className="rounded bg-[#C8F542]" />
                          </div>
                        </div>
                      </div>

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
                          fill="#FF4820"
                          stroke="#111215"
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
                      className={`rounded-full border-[1.5px] border-[#111215] px-3.5 py-1 font-mono-ui text-[10px] font-semibold shadow-[1.5px_1.5px_0_#111215] transition-colors cursor-pointer ${
                        frameSelected ? "bg-[#C8F542]" : "bg-white hover:bg-[#FFEBE4]"
                      }`}
                    >
                      {frameSelected ? "✓ Layout locked" : "Select concept ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-[#111215] mt-5">
                    Craft with intent
                  </h3>
                  <p className="text-xs text-[#2B2726] mt-2 leading-relaxed">
                    Shape logos, packaging dielines, brochures, and custom illustrations on grid.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#111215]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Vector art
                  </span>
                  <span className="rounded-full border border-[#111215]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Layout grids
                  </span>
                </div>
              </motion.div>

              {/* 03 / ANIMATE & EDIT */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="rounded-[24px] border-2 border-[#111215] bg-[#9EE3FF] text-[#111215] p-5 sm:p-6 shadow-[4px_4px_0_#111215] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    03 / MOTION
                  </div>

                  <div
                    onClick={handleRunTest}
                    className="h-28 flex items-center justify-center gap-3 relative cursor-pointer select-none"
                  >
                    <div className="w-12 h-20 rounded-xl bg-white border-2 border-[#111215] shadow-[2px_2px_0_#111215] flex items-center justify-center">
                      <span className="w-7 h-7 rounded-full bg-[#111215] text-white flex items-center justify-center text-[10px]">
                        ▶
                      </span>
                    </div>

                    <div className="relative w-8 h-10 flex items-center justify-center">
                      <svg viewBox="0 0 36 30" className="w-full h-full overflow-visible">
                        <path
                          d="M 0 18 Q 18 2, 36 16"
                          fill="none"
                          stroke="#111215"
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
                        className="absolute w-3 h-3 rounded-full bg-[#FF4820] border-[1.5px] border-[#111215]"
                      />
                    </div>

                    <motion.div
                      animate={
                        testRunState === "passed"
                          ? { scale: [1, 1.1, 1], borderColor: "#111215" }
                          : { scale: 1 }
                      }
                      className="w-11 h-16 rounded-xl bg-white border-2 border-[#111215] shadow-[2px_2px_0_#111215] flex items-center justify-center font-bold"
                    >
                      <span
                        className={
                          testRunState === "passed" ? "text-[#111215]" : "text-[#9EE3FF]"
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
                      className={`rounded-full border-[1.5px] border-[#111215] px-3.5 py-1 font-mono-ui text-[10px] font-semibold shadow-[1.5px_1.5px_0_#111215] transition-colors cursor-pointer ${
                        testRunState === "passed"
                          ? "bg-[#C8F542]"
                          : "bg-white hover:bg-[#C8F542]"
                      }`}
                    >
                      {testRunState === "running"
                        ? "Rendering..."
                        : testRunState === "passed"
                          ? "✓ 4K graded"
                          : "Preview cut ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-[#111215] mt-5">Animate &amp; edit</h3>
                  <p className="text-xs text-[#2B2726] mt-2 leading-relaxed">
                    Add rhythm with 2D animation, clean video cuts, and calibrated color grading.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#111215]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    2D Motion
                  </span>
                  <span className="rounded-full border border-[#111215]/55 px-2.5 py-0.5 font-mono-ui text-[10px]">
                    Social reels
                  </span>
                </div>
              </motion.div>

              {/* 04 / DELIVER */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="rounded-[24px] border-2 border-[#111215] bg-[#1D4ED8] text-white p-5 sm:p-6 shadow-[4px_4px_0_#111215] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-ui text-[10px] font-bold tracking-[0.1em] mb-4">
                    04 / DELIVER
                  </div>

                  <div
                    onClick={() => setBuildShipped((s) => !s)}
                    className="h-28 flex items-center justify-center cursor-pointer select-none"
                  >
                    <div className="w-36 h-22 rounded-xl bg-white border-2 border-[#111215] shadow-[3px_3px_0_#111215] p-2 flex flex-col justify-between">
                      <div className="flex items-center gap-1 pb-1 border-b border-[#111215]/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4820]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8F542]" />
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 flex-1 pt-1.5">
                        <div className="rounded bg-[#111215] text-[#C8F542] font-mono-ui text-[10px] font-bold flex items-center justify-center">
                          VECTOR
                        </div>
                        <div className="rounded bg-[#A9E6FF] border border-[#111215]/20 flex items-center justify-center overflow-hidden">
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
                              fill="#FF4820"
                              stroke="#111215"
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
                      className={`rounded-full border-[1.5px] border-[#111215] px-3.5 py-1 font-mono-ui text-[10px] font-semibold text-[#111215] shadow-[1.5px_1.5px_0_#111215] transition-colors cursor-pointer ${
                        buildShipped ? "bg-[#C8F542]" : "bg-white hover:bg-[#C8F542]"
                      }`}
                    >
                      {buildShipped ? "✓ Files exported" : "Export masters ↗"}
                    </button>
                  </div>

                  <h3 className="font-display text-2xl text-white mt-5">Ready to launch</h3>
                  <p className="text-xs text-white/85 mt-2 leading-relaxed">
                    Deliver organized vector artwork, packaging dielines, and 4K motion masters.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-white/55 px-2.5 py-0.5 font-mono-ui text-[10px] text-white">
                    Vector masters
                  </span>
                  <span className="rounded-full border border-white/55 px-2.5 py-0.5 font-mono-ui text-[10px] text-white">
                    4K Exports
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <p className="text-center text-xs text-[#5A5D66] dark:text-[#A4A8B4] mt-8">
            Try the illustrations — each stage has a small interaction.
          </p>
        </div>
      </section>
    </>
  );
};
