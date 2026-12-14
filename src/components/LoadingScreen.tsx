import React, { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { playClick } from "../utils/sound";
import { ThemeSwitch } from "./ThemeSwitch";

interface LoadingScreenProps {
  onComplete: () => void;
  themeMode?: "light" | "dark";
  onToggleTheme?: () => void;
}

// Left ribbon segment entering from bottom-left up to the "2026" gap
const RIBBON_LEFT_ENTRY =
  "M -40 278 C 4 274, 34 266, 60 254";

// Left ribbon resuming after "2026" gap and sweeping into the calligraphic cursive "P"
const RIBBON_P_PATH =
  "M 118 222 C 142 206, 158 184, 174 162 C 190 140, 222 142, 224 166 C 226 188, 198 198, 176 192 C 156 186, 160 218, 184 220 C 204 222, 210 198, 194 186";

// Right ribbon forming a true two-arch cursive "M" between "TO" and "Y", then sweeping down to the caption gap
const RIBBON_M_PATH =
  "M 642 132 C 646 80, 668 60, 686 66 C 702 72, 702 104, 694 128 C 702 82, 724 60, 744 66 C 762 72, 762 108, 754 142 C 746 178, 752 214, 774 236";

// Right ribbon resuming after the "GRAPHIC DESIGNER / 2D MOTION" gap
const RIBBON_RIGHT_EXIT =
  "M 946 248 C 974 236, 998 218, 1020 194";

// Curved baseline paths sitting squarely inside the bottom-right ribbon gap
const TAIL_TEXT_PATH_PRIMARY =
  "M 768 238 C 808 282, 892 286, 948 248";

const TAIL_TEXT_PATH_SECONDARY =
  "M 772 258 C 812 300, 890 304, 946 268";

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  themeMode = "dark",
  onToggleTheme,
}) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [selectedChip, setSelectedChip] = useState<"Select" | "Select All" | "Paste">("Select All");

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

  const capsuleWidth = 68 + (progress / 100) * 86; // Expands smoothly 68 -> 154 as loading completes
  const isDark = themeMode === "dark";
  const ink = isDark ? "#FAF8F4" : "#111215";
  const capsuleCore = isDark ? "#0D0E12" : "#111215";
  const ribbonColor = isDark ? "#FAF8F4" : "#111215";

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
      {/* Corner Studio Tool Props (Framing Cards & Vector Toolbars) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Top-Left Tilted Studio Artboard Card + Select / Select All / Paste Pill */}
        <motion.div
          initial={{ opacity: 0, x: -32, y: -24, rotate: -14 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: -11 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex flex-col gap-2.5 absolute -left-8 top-20 rounded-3xl border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] p-5 shadow-[6px_6px_0_#111215] dark:shadow-[6px_6px_0_var(--accent-highlight)] w-[290px]"
        >
          <div className="flex items-center justify-between font-mono-ui text-[9px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
            <span>SPIKEY.WORKSPACE</span>
            <span className="px-2 py-0.5 rounded-full bg-[var(--accent-highlight)] text-[#111215] font-bold">
              2026
            </span>
          </div>

          <div className="pointer-events-auto inline-flex items-center rounded-xl border-2 border-[#111215] dark:border-white/25 bg-[#111215] text-[#FFFDF7] overflow-hidden shadow-[3px_3px_0_var(--accent-primary)]">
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
                    ? "bg-[var(--accent-highlight)] text-[#111215] font-bold"
                    : "hover:bg-white/10 text-white/85"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Top-Right Tilted Vector Toolbar + Gradient Swatch Chip */}
        <motion.div
          initial={{ opacity: 0, x: 32, y: -24, rotate: 18 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: 14 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex items-start gap-3 absolute -right-6 top-20"
        >
          <div className="rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-[#1A1C23] p-2.5 flex items-center gap-2.5 shadow-[5px_5px_0_#111215] dark:shadow-[5px_5px_0_var(--accent-primary)]">
            <svg viewBox="0 0 180 28" className="w-40 h-6" fill="none">
              <path d="M10 6 L10 20 L14 16 L19 16 Z" fill="#FFFDF7" />
              <rect
                x="34"
                y="7"
                width="14"
                height="14"
                rx="2"
                stroke="var(--accent-highlight)"
                strokeWidth="1.8"
                strokeDasharray="3 2"
              />
              <path
                d="M70 6 L78 16 L73 22 L67 22 L62 16 Z"
                stroke="#FFFDF7"
                strokeWidth="1.6"
                fill="none"
              />
              <circle cx="70" cy="14" r="1.5" fill="var(--accent-primary)" />
              <path d="M96 9 H108 V21 M93 12 H105" stroke="var(--accent-secondary)" strokeWidth="1.8" />
              <path d="M126 19 L136 9 M133 8 L138 13" stroke="#FFFDF7" strokeWidth="2" strokeLinecap="round" />
              <circle cx="158" cy="14" r="5.5" fill="var(--accent-primary)" stroke="#FFFDF7" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="rounded-xl border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] p-2 shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-highlight)]">
            <div className="grid grid-cols-2 gap-1 w-10 h-10">
              <span className="rounded bg-[var(--accent-primary)]" />
              <span className="rounded bg-[var(--accent-highlight)]" />
              <span className="rounded bg-[var(--accent-secondary)]" />
              <span className="rounded bg-[#1D4ED8]" />
            </div>
          </div>
        </motion.div>

        {/* Bottom-Right Studio Index Grid Chip + Pointer Cursor */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: -7 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex items-center gap-3 absolute right-10 bottom-22 rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-[#111215] text-[#FFFDF7] px-4 py-2.5 shadow-[5px_5px_0_var(--accent-highlight)]"
        >
          <div className="font-mono-ui text-[10px] leading-tight">
            <span className="text-[var(--accent-highlight)] font-bold mr-1.5">01</span>Brand
            <span className="text-white/35 mx-2">·</span>
            <span className="text-[var(--accent-secondary)] font-bold mr-1.5">02</span>Motion
            <span className="text-white/35 mx-2">·</span>
            <span className="text-[var(--accent-primary)] font-bold mr-1.5">03</span>Pack
          </div>
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
            <path d="M4 3 L19 11 L12 13.5 L9.5 21 Z" fill="var(--accent-highlight)" stroke="#111215" strokeWidth="1.5" />
          </svg>
        </motion.div>
      </div>

      {/* Top Row: Studio Wordmark + Theme Toggle + Enter / Skip */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4">
        <div className="font-display text-2xl sm:text-[26px] tracking-[-0.04em] text-[#111215] dark:text-[#FAF8F4] inline-flex items-center gap-1.5 whitespace-nowrap">
          <span>spikey</span>
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rounded-full bg-[var(--accent-primary)] translate-y-[1px]"
          />
        </div>

        <div className="flex items-center gap-3">
          {onToggleTheme && (
            <ThemeSwitch
              themeMode={themeMode}
              onToggle={() => onToggleTheme()}
              size="sm"
              stopPropagation
            />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className="min-h-[40px] rounded-full border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] hover:bg-[var(--accent-highlight)] dark:hover:bg-[var(--accent-highlight)] hover:text-[#111215] px-4 py-1.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.1em] text-[#111215] dark:text-[#FAF8F4] shadow-[3px_3px_0_#111215] dark:shadow-[3px_3px_0_var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            {isReady ? "Enter studio ↗" : "Skip intro ↗"}
          </button>
        </div>
      </div>

      {/* Centerpiece: Calligraphic Ribbon "WELCOME TO MY PORTFOLIO" + Stretching Smiley O */}
      <div className="relative z-10 w-full max-w-[940px] mx-auto my-auto flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <svg
            viewBox="0 0 960 330"
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="Welcome to my portfolio — Spikey graphic designer and 2D motion studio"
          >
            <defs>
              <path id="intro-tail-text-primary" d={TAIL_TEXT_PATH_PRIMARY} />
              <path id="intro-tail-text-secondary" d={TAIL_TEXT_PATH_SECONDARY} />
            </defs>

            {/* Left Entry Ribbon Segment */}
            <motion.path
              d={RIBBON_LEFT_ENTRY}
              fill="none"
              stroke={ribbonColor}
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* "2026" Embedded Directly in Left Ribbon Gap */}
            <motion.g
              transform="translate(89, 239) rotate(-25)"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <text
                x="0"
                y="4.5"
                textAnchor="middle"
                fill="var(--accent-primary)"
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="800"
                fontSize="14.5"
                letterSpacing="0.06em"
              >
                2026
              </text>
            </motion.g>

            {/* Calligraphic Cursive "P" Ribbon Forming "PORTFOLIO" */}
            <motion.path
              d={RIBBON_P_PATH}
              fill="none"
              stroke={ribbonColor}
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Tilted Solar Flare "WELCOME" Card + 3D Pill Fold + Top-Left 4-Point Starburst */}
            <motion.g
              initial={{ rotate: -6, scale: 0.92, opacity: 0 }}
              animate={{ rotate: -2, scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "350px 92px" }}
            >
              {/* Subtle Rounded White/Lime 3D Fold Behind Right Edge */}
              <rect
                x="472"
                y="36"
                width="74"
                height="112"
                rx="37"
                fill={isDark ? "#E5E7EB" : "#111215"}
                opacity={isDark ? 0.92 : 0.2}
              />
              {/* Atmosphere Welcome Pill */}
              <path
                d="M 164 68 Q 164 46, 186 46 L 516 46 Q 544 46, 544 74 L 544 110 Q 544 138, 516 138 L 164 138 Z"
                fill="var(--accent-primary)"
                stroke={isDark ? "#FAF8F4" : "#111215"}
                strokeWidth="2.5"
              />
              {/* Top crisp highlight rim */}
              <line
                x1="184"
                y1="52"
                x2="514"
                y2="52"
                stroke="var(--accent-on-primary)"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.85"
              />
              <text
                x="352"
                y="112"
                textAnchor="middle"
                fill="var(--accent-on-primary)"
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
                fill={isDark ? "#FAF8F4" : "var(--accent-highlight)"}
                stroke="#111215"
                strokeWidth="2"
                strokeLinejoin="round"
                animate={{ rotate: [0, 12, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "164px 46px" }}
              />
            </motion.g>

            {/* "TO" */}
            <text
              x="556"
              y="128"
              fill={ink}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="66"
              letterSpacing="-0.04em"
            >
              TO
            </text>

            {/* True Two-Arch Calligraphic Cursive "M" Ribbon */}
            <motion.path
              d={RIBBON_M_PATH}
              fill="none"
              stroke={ribbonColor}
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.35 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* "Y" right next to cursive "M" to clearly spell "MY" */}
            <text
              x="774"
              y="128"
              fill={ink}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="66"
              letterSpacing="-0.04em"
            >
              Y
            </text>

            {/* Heavy Display "ORTFOLI" Base (paired with Cursive Ribbon "P") */}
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

            {/* Expanding Animated Vector & Motion Capsule "O" Driven by Loading Progress */}
            <g transform="translate(546, 166)">
              <defs>
                <clipPath id="o-design-clip">
                  <rect
                    x="6"
                    y="6"
                    width={Math.max(30, capsuleWidth - 12)}
                    height="46"
                    rx="11"
                  />
                </clipPath>
              </defs>

              {/* Outer Rounded Pill Frame */}
              <rect
                x="0"
                y="0"
                width={capsuleWidth}
                height="58"
                rx="16"
                fill={capsuleCore}
                stroke={ink}
                strokeWidth="3"
              />

              {/* Designing-Related Vector Canvas Inside "O" */}
              <g clipPath="url(#o-design-clip)">
                {/* Drafting Grid */}
                <line x1="0" y1="20" x2="160" y2="20" stroke="#FAF8F4" strokeOpacity="0.1" strokeWidth="1" />
                <line x1="0" y1="38" x2="160" y2="38" stroke="#FAF8F4" strokeOpacity="0.1" strokeWidth="1" />
                <line x1="40" y1="0" x2="40" y2="58" stroke="#FAF8F4" strokeOpacity="0.1" strokeWidth="1" />
                <line x1="82" y1="0" x2="82" y2="58" stroke="#FAF8F4" strokeOpacity="0.1" strokeWidth="1" />
                <line x1="124" y1="0" x2="124" y2="58" stroke="#FAF8F4" strokeOpacity="0.1" strokeWidth="1" />

                {/* Tangent Control Line + Handles */}
                <line
                  x1="22"
                  y1="38"
                  x2="52"
                  y2="16"
                  stroke="#A9E6FF"
                  strokeWidth="1.4"
                  strokeDasharray="2.5 2.5"
                />
                <circle cx="52" cy="16" r="2.6" fill="#A9E6FF" />

                {/* Live Bezier Curve Stretching with Capsule */}
                <path
                  d={`M 22 38 C 46 14, ${Math.max(54, capsuleWidth * 0.52)} 44, ${Math.max(42, capsuleWidth - 24)} 22`}
                  fill="none"
                  stroke="var(--accent-highlight)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />

                {/* Keyframe Diamond Start Node */}
                <polygon
                  points="22,33 27,38 22,43 17,38"
                  fill="var(--accent-primary)"
                  stroke="#FAF8F4"
                  strokeWidth="1.2"
                />

                {/* Mid Vector Anchor Handle */}
                <rect
                  x={Math.max(30, capsuleWidth * 0.48) - 3}
                  y="28"
                  width="6"
                  height="6"
                  fill="#FAF8F4"
                  stroke="var(--accent-primary)"
                  strokeWidth="1.5"
                />

                {/* Studio CMYK/Accent Swatch Chips */}
                <circle cx="20" cy="16" r="2.8" fill="var(--accent-primary)" />
                <circle cx="29" cy="16" r="2.8" fill="var(--accent-highlight)" />
                <circle cx="38" cy="16" r="2.8" fill="var(--accent-secondary)" />

                {/* Pen Tool Nib at Growing Tip */}
                <g transform={`translate(${Math.max(38, capsuleWidth - 26)}, 22)`}>
                  <path
                    d="M 0 -5 L 8 2 L 3 9 L -3 9 L -8 2 Z"
                    fill="var(--accent-primary)"
                    stroke="#FAF8F4"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="0" cy="2" r="1.5" fill="#FAF8F4" />
                </g>
              </g>
            </g>

            {/* Bottom-Right Ribbon Exit Segment after Caption Gap */}
            <motion.path
              d={RIBBON_RIGHT_EXIT}
              fill="none"
              stroke={ribbonColor}
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.35 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Crisp Unobstructed Curved Ribbon Typography Inside the Open Gap */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <text
                fill="var(--accent-primary)"
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="800"
                fontSize="14"
                letterSpacing="0.09em"
              >
                <textPath
                  href="#intro-tail-text-primary"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  GRAPHIC DESIGNER
                </textPath>
              </text>
              <text
                fill={isDark ? "var(--accent-highlight)" : "#111215"}
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="800"
                fontSize="12"
                letterSpacing="0.12em"
              >
                <textPath
                  href="#intro-tail-text-secondary"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  ✦ 2D MOTION ✦
                </textPath>
              </text>
            </motion.g>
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
              className="min-h-[44px] inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[var(--accent-highlight)] text-[#FFFDF7] dark:text-[#111215] pl-6 pr-2.5 py-2 text-xs sm:text-sm font-semibold shadow-[0_12px_26px_rgba(17,18,21,0.18)] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <span>Enter studio</span>
              <span className="w-7 h-7 rounded-full bg-[var(--accent-highlight)] text-[#111215] border border-[#111215] flex items-center justify-center text-xs font-bold">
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

      {/* Bottom Baseline Progress Track with Animated Walking Smiley Mascot */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto pt-8">
        <div className="flex items-center gap-4 sm:gap-6 font-mono-ui text-xs sm:text-sm font-bold tracking-tight">
          <span className="text-[#111215] dark:text-[#FAF8F4] whitespace-nowrap shrink-0">
            [ SPIKEY ]
          </span>

          {/* Baseline Track + Walking Mascot */}
          <div className="relative flex-1 h-[2px] bg-[#111215]/15 dark:bg-white/15">
            <div
              className="absolute inset-y-0 left-0 right-0 bg-[var(--accent-primary)] origin-left"
              style={{ transform: `scaleX(${progress / 100})` }}
            />

            {/* Walking Atmosphere Smiley Mascot */}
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
                <path
                  d="M16 33 Q 6 35, 11 42"
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="11" cy="42" r="3.5" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />

                <path
                  d="M46 31 Q 54 27, 58 22"
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="58" cy="21" r="3.5" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />

                <motion.g
                  animate={isReady ? { rotate: 0 } : { rotate: [-14, 14, -14] }}
                  transition={{ duration: 0.45, repeat: Infinity }}
                  style={{ transformOrigin: "26px 46px" }}
                >
                  <path d="M26 46 L21 58" stroke="var(--accent-primary)" strokeWidth="3.8" strokeLinecap="round" />
                  <ellipse cx="19" cy="59" rx="5.5" ry="3.2" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />
                </motion.g>
                <motion.g
                  animate={isReady ? { rotate: 0 } : { rotate: [14, -14, 14] }}
                  transition={{ duration: 0.45, repeat: Infinity }}
                  style={{ transformOrigin: "38px 46px" }}
                >
                  <path d="M38 46 L44 58" stroke="var(--accent-primary)" strokeWidth="3.8" strokeLinecap="round" />
                  <ellipse cx="46" cy="59" rx="5.5" ry="3.2" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />
                </motion.g>

                <circle
                  cx="32"
                  cy="31"
                  r="17"
                  fill="var(--accent-primary)"
                  stroke={ink}
                  strokeWidth="2.4"
                />
                <circle cx="34" cy="27" r="1.8" fill="var(--accent-on-primary)" />
                <circle cx="41" cy="26" r="1.8" fill="var(--accent-on-primary)" />
                <path
                  d="M 33 33 Q 38 38.5, 43 32"
                  fill="none"
                  stroke="var(--accent-on-primary)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </motion.svg>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#111215] dark:text-[#FAF8F4] whitespace-nowrap shrink-0">
            <span className="hidden sm:inline">spikey.portfolio</span>
            <span className="text-[var(--accent-primary)] tabular-nums">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
