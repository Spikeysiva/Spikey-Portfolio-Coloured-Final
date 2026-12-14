import React, { useCallback, useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { playClick } from "../utils/sound";

interface LoadingScreenProps {
  onComplete: () => void;
  themeMode?: "light" | "dark";
  onToggleTheme?: () => void;
}

const RIBBON_LOOP_PATH =
  "M -40 272 C 42 268, 98 250, 146 218 C 170 202, 184 160, 206 160 C 230 160, 232 198, 198 200 C 172 202, 174 170, 194 162 C 210 156, 202 204, 196 232 L 704 232 C 740 232, 738 184, 734 134 C 730 86, 694 74, 678 102 C 668 122, 686 128, 704 98 C 718 74, 744 82, 750 128 C 756 172, 758 228, 804 260 C 856 296, 938 274, 1010 218";

const TAIL_TEXT_PATH =
  "M 762 206 C 774 256, 822 288, 888 280 C 938 274, 978 248, 1020 218";

const RIBBON_CAPTION =
  "GRAPHIC DESIGNER ✦ 2D MOTION & VIDEO ✦ BRAND SYSTEMS ✦ GRAPHIC DESIGNER ✦ 2D MOTION & VIDEO ✦ BRAND SYSTEMS ✦ ";

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  themeMode = "light",
  onToggleTheme,
}) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [selectedChip, setSelectedChip] = useState<"Select" | "Select All" | "Paste">("Select All");
  const tailTextPathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const duration = prefersReduced ? 650 : 2400;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setIsReady(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Continuous live ribbon text glide along the calligraphic tail
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    let offset = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      offset -= dt * 0.011;
      if (offset <= -50) offset += 50;
      if (tailTextPathRef.current) {
        tailTextPathRef.current.setAttribute("startOffset", `${offset.toFixed(2)}%`);
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleOpen = useCallback(() => {
    playClick();
    setProgress(100);
    setIsReady(true);
    window.setTimeout(() => {
      onComplete();
    }, 140);
  }, [onComplete]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || (isReady && e.key === " ")) {
        e.preventDefault();
        handleOpen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isReady, handleOpen]);

  const capsuleWidth = 64 + (progress / 100) * 84; // Expands smoothly 64 -> 148 as loading completes
  const isDark = themeMode === "dark";
  const ink = isDark ? "#FAF8F4" : "#111215";
  const paper = isDark ? "#151821" : "#FFFDF7";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={
        isReady
          ? "Spikey portfolio ready, press Enter or click to open"
          : `Loading Spikey portfolio, ${progress} percent`
      }
      onClick={() => {
        if (isReady) handleOpen();
      }}
      initial={{ y: 0, opacity: 1 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`fixed inset-0 z-50 bg-[#FAF8F4] dark:bg-[#0D0E12] bg-studio-dots text-[#111215] dark:text-[#FAF8F4] flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-6 sm:py-8 overflow-hidden select-none ${
        isReady ? "cursor-pointer" : ""
      }`}
    >
      {/* Reference Image 3 Corner Studio Tool Props (Framing Cards & Vector Toolbars) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Top-Left Tilted Studio Artboard Card + Select / Select All / Paste Pill */}
        <motion.div
          initial={{ opacity: 0, x: -32, y: -24, rotate: -14 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: -11 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex flex-col gap-2.5 absolute -left-8 top-20 rounded-3xl border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] p-5 shadow-[6px_6px_0_#111215] dark:shadow-[6px_6px_0_rgba(200,245,66,0.35)] w-[290px]"
        >
          <div className="flex items-center justify-between font-mono-ui text-[9px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
            <span>SPIKEY.WORKSPACE</span>
            <span className="px-2 py-0.5 rounded-full bg-[#C8F542] text-[#111215] font-bold">
              2026
            </span>
          </div>

          <div className="pointer-events-auto inline-flex items-center rounded-xl border-2 border-[#111215] dark:border-white/25 bg-[#111215] text-[#FFFDF7] overflow-hidden shadow-[3px_3px_0_#FF4820]">
            {(["Select", "Select All", "Paste"] as const).map((item, idx) => (
              <button
                key={item}
                type="button"
                data-sound-custom="true"
                onClick={(e) => {
                  e.stopPropagation();
                  playClick();
                  setSelectedChip(item);
                }}
                className={`px-3 py-1.5 font-mono-ui text-[10px] font-semibold transition-colors cursor-pointer ${
                  idx > 0 ? "border-l border-white/15" : ""
                } ${
                  selectedChip === item
                    ? "bg-[#C8F542] text-[#111215] font-bold"
                    : "hover:bg-white/10 text-white/85"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Top-Right Tilted Vector Toolbar + Gradient Swatch Chip (Image 3 style) */}
        <motion.div
          initial={{ opacity: 0, x: 32, y: -24, rotate: 18 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: 14 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex items-start gap-3 absolute -right-6 top-20"
        >
          {/* Floating Adobe-style Dark Vector Toolbar */}
          <div className="rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-[#1A1C23] p-2.5 flex items-center gap-2.5 shadow-[5px_5px_0_#111215] dark:shadow-[5px_5px_0_#FF4820]">
            <svg viewBox="0 0 180 28" className="w-40 h-6" fill="none">
              {/* Move cursor */}
              <path d="M10 6 L10 20 L14 16 L19 16 Z" fill="#FFFDF7" />
              {/* Dashed selection */}
              <rect
                x="34"
                y="7"
                width="14"
                height="14"
                rx="2"
                stroke="#C8F542"
                strokeWidth="1.8"
                strokeDasharray="3 2"
              />
              {/* Pen nib */}
              <path
                d="M70 6 L78 16 L73 22 L67 22 L62 16 Z"
                stroke="#FFFDF7"
                strokeWidth="1.6"
                fill="none"
              />
              <circle cx="70" cy="14" r="1.5" fill="#FF4820" />
              {/* Crop marks */}
              <path d="M96 9 H108 V21 M93 12 H105" stroke="#A9E6FF" strokeWidth="1.8" />
              {/* Eyedropper */}
              <path d="M126 19 L136 9 M133 8 L138 13" stroke="#FFFDF7" strokeWidth="2" strokeLinecap="round" />
              {/* Brush stroke */}
              <circle cx="158" cy="14" r="5.5" fill="#FF4820" stroke="#FFFDF7" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Swatch Grid Card */}
          <div className="rounded-xl border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] p-2 shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_#C8F542]">
            <div className="grid grid-cols-2 gap-1 w-10 h-10">
              <span className="rounded bg-[#FF4820]" />
              <span className="rounded bg-[#C8F542]" />
              <span className="rounded bg-[#A9E6FF]" />
              <span className="rounded bg-[#1D4ED8]" />
            </div>
          </div>
        </motion.div>

        {/* Bottom-Right Studio Index Grid Chip + Pointer Cursor (Image 3 style) */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: -7 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex items-center gap-3 absolute right-10 bottom-22 rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-[#111215] text-[#FFFDF7] px-4 py-2.5 shadow-[5px_5px_0_#C8F542]"
        >
          <div className="font-mono-ui text-[10px] leading-tight">
            <span className="text-[#C8F542] font-bold mr-1.5">01</span>Brand
            <span className="text-white/35 mx-2">·</span>
            <span className="text-[#A9E6FF] font-bold mr-1.5">02</span>Motion
            <span className="text-white/35 mx-2">·</span>
            <span className="text-[#FF4820] font-bold mr-1.5">03</span>Pack
          </div>
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
            <path d="M4 3 L19 11 L12 13.5 L9.5 21 Z" fill="#C8F542" stroke="#111215" strokeWidth="1.5" />
          </svg>
        </motion.div>
      </div>

      {/* Top Row: Studio Wordmark + Theme Toggle + Enter / Skip */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4">
        <div className="font-display text-2xl sm:text-[26px] tracking-[-0.04em] text-[#111215] dark:text-[#FAF8F4] inline-flex items-center gap-1.5 whitespace-nowrap">
          <span>spikey</span>
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rounded-full bg-[#FF4820] translate-y-[1px]"
          />
        </div>

        <div className="flex items-center gap-2.5">
          {onToggleTheme && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleTheme();
              }}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              className="w-10 h-10 rounded-full border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] hover:bg-[#C8F542] dark:hover:bg-[#C8F542] hover:text-[#111215] text-[#111215] dark:text-[#FAF8F4] flex items-center justify-center shadow-[3px_3px_0_#111215] dark:shadow-[3px_3px_0_var(--accent-primary)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className="min-h-[40px] rounded-full border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] hover:bg-[#C8F542] dark:hover:bg-[#C8F542] hover:text-[#111215] px-4 py-1.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.1em] text-[#111215] dark:text-[#FAF8F4] shadow-[3px_3px_0_#111215] dark:shadow-[3px_3px_0_var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4820]"
          >
            {isReady ? "Enter studio ↗" : "Skip intro ↗"}
          </button>
        </div>
      </div>

      {/* Centerpiece: Reference Image 2 Calligraphic Ribbon + WELCOME TO MY PORTFOLIO + Stretching Smiley O */}
      <div className="relative z-10 w-full max-w-[940px] mx-auto my-auto flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <svg
            viewBox="0 0 960 320"
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="Welcome to my portfolio — Spikey graphic and motion studio"
          >
            <defs>
              <path id="intro-ribbon-path" d={RIBBON_LOOP_PATH} />
              <path id="intro-tail-text-path" d={TAIL_TEXT_PATH} />
            </defs>

            {/* Flowing Calligraphic Ribbon Stroke Outer Ink Outline + Inner Ribbon */}
            <motion.path
              d={RIBBON_LOOP_PATH}
              fill="none"
              stroke={ink}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0.05, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d={RIBBON_LOOP_PATH}
              fill="none"
              stroke="#C8F542"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0.05, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Tilted "2026" Pill on Left Ribbon Curve */}
            <g transform="translate(86, 236) rotate(-28)">
              <rect
                x="-28"
                y="-12"
                width="56"
                height="24"
                rx="12"
                fill="#FF4820"
                stroke={ink}
                strokeWidth="2.5"
              />
              <text
                x="0"
                y="4.5"
                textAnchor="middle"
                fill="#FFFDF7"
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="800"
                fontSize="12"
                letterSpacing="0.06em"
              >
                2026
              </text>
            </g>

            {/* Tilted Solar Flare "WELCOME" Card + Top-Left 4-Point Star Burst */}
            <motion.g
              initial={{ rotate: -6, scale: 0.92, opacity: 0 }}
              animate={{ rotate: -2, scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "345px 92px" }}
            >
              {/* Hard Studio Shadow */}
              <rect
                x="162"
                y="46"
                width="380"
                height="92"
                rx="22"
                fill={isDark ? "#C8F542" : "#111215"}
                transform="translate(6, 6)"
              />
              {/* Solar Flare Pill */}
              <rect
                x="162"
                y="46"
                width="380"
                height="92"
                rx="22"
                fill="#FF4820"
                stroke={ink}
                strokeWidth="3.5"
              />
              <text
                x="352"
                y="110"
                textAnchor="middle"
                fill="#FFFDF7"
                fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
                fontWeight="800"
                fontSize="58"
                letterSpacing="-0.03em"
              >
                WELCOME
              </text>

              {/* 4-Point Studio Starburst on Top-Left Corner */}
              <motion.path
                d="M164 20 L170 40 L190 46 L170 52 L164 72 L158 52 L138 46 L158 40 Z"
                fill="#C8F542"
                stroke="#111215"
                strokeWidth="2.5"
                strokeLinejoin="round"
                animate={{ rotate: [0, 12, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "164px 46px" }}
              />
            </motion.g>

            {/* "TO" + Cursive Ribbon "M" + "Y" */}
            <text
              x="568"
              y="128"
              fill={ink}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="68"
              letterSpacing="-0.04em"
            >
              TO
            </text>
            <text
              x="772"
              y="128"
              fill={ink}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="68"
              letterSpacing="-0.04em"
            >
              Y
            </text>

            {/* Heavy Display "PORTFOLI" Base */}
            <text
              x="222"
              y="224"
              fill={ink}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="78"
              letterSpacing="-0.045em"
            >
              ORTFOLI
            </text>

            {/* Expanding Animated Smiley Pill Capsule "O" Driven by Loading Progress */}
            <g transform="translate(548, 166)">
              {/* Outer Solar Flare Capsule */}
              <rect
                x="0"
                y="0"
                width={capsuleWidth}
                height="58"
                rx="16"
                fill="#FF4820"
                stroke={ink}
                strokeWidth="3.5"
              />
              {/* Inner High-Contrast Core */}
              <rect
                x="11"
                y="9"
                width={Math.max(24, capsuleWidth - 22)}
                height="40"
                rx="9"
                fill={paper}
                stroke={ink}
                strokeWidth="2.2"
              />
              {/* Smiling Face on the Growing End */}
              <g transform={`translate(${Math.max(24, capsuleWidth - 26)}, 29)`}>
                <circle cx="-4" cy="-3" r="1.8" fill={ink} />
                <circle cx="4" cy="-3" r="1.8" fill={ink} />
                <path
                  d="M -5 3 Q 0 8.5, 5 3"
                  fill="none"
                  stroke="#FF4820"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Continuous Flowing Ribbon Typography along Lower Right Curve */}
            <text
              fill="#FF4820"
              fontFamily="'JetBrains Mono', monospace"
              fontWeight="800"
              fontSize="13.5"
              letterSpacing="0.11em"
            >
              <textPath ref={tailTextPathRef} href="#intro-tail-text-path" startOffset="2%">
                {RIBBON_CAPTION}
              </textPath>
            </text>
          </svg>
        </motion.div>

        {/* Enter CTA when ready */}
        <div className="mt-2 h-12 flex items-center justify-center">
          {isReady ? (
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[44px] inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[#C8F542] text-[#FFFDF7] dark:text-[#111215] pl-6 pr-2.5 py-2 text-xs sm:text-sm font-semibold shadow-[0_12px_26px_rgba(17,18,21,0.18)] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4820]"
            >
              <span>Enter studio</span>
              <span className="w-7 h-7 rounded-full bg-[#C8F542] text-[#111215] border border-[#111215] flex items-center justify-center text-xs font-bold">
                ↗
              </span>
            </motion.button>
          ) : (
            <span className="font-mono-ui text-[11px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4]">
              Crafting studio canvas · {progress}%
            </span>
          )}
        </div>
      </div>

      {/* Bottom Baseline Progress Track with Animated Walking Smiley Mascot (Reference Image 2) */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto pt-8">
        <div className="flex items-center gap-4 sm:gap-6 font-mono-ui text-xs sm:text-sm font-bold tracking-tight">
          <span className="text-[#111215] dark:text-[#FAF8F4] whitespace-nowrap shrink-0">
            [ SPIKEY ]
          </span>

          {/* Baseline Track + Walking Mascot */}
          <div className="relative flex-1 h-[2px] bg-[#111215]/15 dark:bg-white/15">
            <div
              className="absolute inset-y-0 left-0 right-0 bg-[#FF4820] origin-left"
              style={{ transform: `scaleX(${progress / 100})` }}
            />

            {/* Walking Solar Flare Smiley Mascot */}
            <div
              aria-hidden="true"
              className="absolute bottom-[1px] -translate-x-1/2 pointer-events-none"
              style={{ left: `${Math.max(4, Math.min(96, progress))}%` }}
            >
              <motion.svg
                viewBox="0 0 64 64"
                className="w-12 h-12 sm:w-14 sm:h-14 overflow-visible"
                animate={isReady ? { y: [0, -3, 0] } : { y: [0, -5, 0] }}
                transition={{
                  duration: isReady ? 1.4 : 0.48,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Left Arm + White Glove */}
                <path
                  d="M16 33 Q 6 35, 11 42"
                  fill="none"
                  stroke="#FF4820"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="11" cy="42" r="3.5" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />

                {/* Right Arm Pointing Forward */}
                <path
                  d="M46 31 Q 54 27, 58 22"
                  fill="none"
                  stroke="#FF4820"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="58" cy="21" r="3.5" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />

                {/* Walking Legs + White Sneakers */}
                <motion.g
                  animate={isReady ? { rotate: 0 } : { rotate: [-14, 14, -14] }}
                  transition={{ duration: 0.45, repeat: Infinity }}
                  style={{ transformOrigin: "26px 46px" }}
                >
                  <path d="M26 46 L21 58" stroke="#FF4820" strokeWidth="3.8" strokeLinecap="round" />
                  <ellipse cx="19" cy="59" rx="5.5" ry="3.2" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />
                </motion.g>
                <motion.g
                  animate={isReady ? { rotate: 0 } : { rotate: [14, -14, 14] }}
                  transition={{ duration: 0.45, repeat: Infinity }}
                  style={{ transformOrigin: "38px 46px" }}
                >
                  <path d="M38 46 L44 58" stroke="#FF4820" strokeWidth="3.8" strokeLinecap="round" />
                  <ellipse cx="46" cy="59" rx="5.5" ry="3.2" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />
                </motion.g>

                {/* Solar Flare Circle Body */}
                <circle
                  cx="32"
                  cy="31"
                  r="17"
                  fill="#FF4820"
                  stroke={ink}
                  strokeWidth="2.4"
                />
                {/* Cute White Smiley Face */}
                <circle cx="34" cy="27" r="1.8" fill="#FFFDF7" />
                <circle cx="41" cy="26" r="1.8" fill="#FFFDF7" />
                <path
                  d="M 33 33 Q 38 38.5, 43 32"
                  fill="none"
                  stroke="#FFFDF7"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </motion.svg>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#111215] dark:text-[#FAF8F4] whitespace-nowrap shrink-0">
            <span className="hidden sm:inline">spikey.portfolio</span>
            <span className="text-[#FF4820] tabular-nums">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
