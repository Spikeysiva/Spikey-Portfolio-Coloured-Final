import React, { useRef, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { playClick, playHover, playToneSwitch } from "../utils/sound";

interface AboutCanvasSectionProps {
  onGoAbout: () => void;
}

const ACCENT_PRESETS = [
  { name: "Acid Lime", hex: "#C8F542", ink: "#111215" },
  { name: "Solar Flare", hex: "#FF4820", ink: "#FFFFFF" },
  { name: "Ultramarine", hex: "#1D4ED8", ink: "#FFFFFF" },
  { name: "Violet", hex: "#7C3AED", ink: "#FFFFFF" },
  { name: "Mint", hex: "#10B981", ink: "#111215" },
  { name: "Berry", hex: "#E11D48", ink: "#FFFFFF" },
  { name: "Amber", hex: "#F59E0B", ink: "#111215" },
] as const;

const SIZE_OPTIONS = [
  { label: "42 px", cls: "text-2xl sm:text-3xl" },
  { label: "56 px", cls: "text-2xl sm:text-[38px]" },
  { label: "64 px", cls: "text-3xl sm:text-[42px]" },
] as const;

const TYPEFACE_OPTIONS = [
  { label: "Bricolage", cls: "font-display" },
  { label: "Editorial", cls: "font-serif italic font-bold" },
  { label: "Mono Studio", cls: "font-mono-ui font-bold" },
] as const;

const TRACKING_OPTIONS = [
  { label: "-4%", cls: "tracking-[-0.04em]" },
  { label: "-1%", cls: "tracking-[-0.01em]" },
  { label: "+2%", cls: "tracking-[0.02em]" },
] as const;

const HIGHLIGHT_STYLES = ["Solid Fill", "Vector Box", "Marker"] as const;

const DISCIPLINE_CHIPS = [
  {
    id: "brand",
    symbol: "✳",
    label: "Logo & Brand ID",
    phrase: "feel human.",
    note: "BEZIER PRECISION · VECTOR MARKS",
    bg: "#C8F542",
    ink: "#111215",
    startX: 36,
    endRotate: -2,
    endY: 4,
  },
  {
    id: "packaging",
    symbol: "◎",
    label: "Packaging & Print",
    phrase: "stand out.",
    note: "CAD DIELINES · FOIL & TACTILE PRINT",
    bg: "#A9E6FF",
    ink: "#111215",
    startX: 12,
    endRotate: 1,
    endY: -3,
  },
  {
    id: "motion",
    symbol: "✦",
    label: "Video & 2D Motion",
    phrase: "move people.",
    note: "KEYFRAME RHYTHM · 60 FPS TIMELINES",
    bg: "#FFEBE4",
    ink: "#111215",
    startX: -12,
    endRotate: -1,
    endY: -3,
  },
  {
    id: "product",
    symbol: "◆",
    label: "Product & Illustration",
    phrase: "stick forever.",
    note: "CUSTOM ARTWORK · INTERACTIVE UI",
    bg: "#FF4820",
    ink: "#FFFFFF",
    startX: -36,
    endRotate: 2,
    endY: 4,
  },
] as const;

interface CanvasStamp {
  id: number;
  xPct: number;
  yPct: number;
  glyph: string;
  color: string;
  rotate: number;
}

const STAMP_GLYPHS = ["✦", "✳", "◆", "◎", "★"];

export const AboutCanvasSection: React.FC<AboutCanvasSectionProps> = ({ onGoAbout }) => {
  const [accentIdx, setAccentIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [typefaceIdx, setTypefaceIdx] = useState(0);
  const [trackingIdx, setTrackingIdx] = useState(0);
  const [styleIdx, setStyleIdx] = useState(0);
  const [boldWeight, setBoldWeight] = useState(true);
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0);
  const [compositionPct, setCompositionPct] = useState(100);
  const [stamps, setStamps] = useState<CanvasStamp[]>([]);

  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 88%", "center 45%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const pct = Math.round(62 + Math.min(1, Math.max(0, latest)) * 38);
    setCompositionPct(pct);
  });

  const canvasScale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const canvasY = useTransform(smoothProgress, [0, 1], [28, 0]);
  const inspectorY = useTransform(smoothProgress, [0, 1], [22, -6]);
  const leftTagX = useTransform(smoothProgress, [0.15, 0.9], [-24, 0]);
  const rightTagX = useTransform(smoothProgress, [0.15, 0.9], [24, 0]);
  const tagOpacity = useTransform(smoothProgress, [0.1, 0.75], [0.35, 1]);
  const bubbleScale = useTransform(smoothProgress, [0.2, 1], [0.96, 1]);

  const pill0X = useTransform(smoothProgress, [0, 1], [DISCIPLINE_CHIPS[0].startX, 0]);
  const pill1X = useTransform(smoothProgress, [0, 1], [DISCIPLINE_CHIPS[1].startX, 0]);
  const pill2X = useTransform(smoothProgress, [0, 1], [DISCIPLINE_CHIPS[2].startX, 0]);
  const pill3X = useTransform(smoothProgress, [0, 1], [DISCIPLINE_CHIPS[3].startX, 0]);
  const pillXs = [pill0X, pill1X, pill2X, pill3X];

  const activeAccent = ACCENT_PRESETS[accentIdx];
  const activeSize = SIZE_OPTIONS[sizeIdx];
  const activeTypeface = TYPEFACE_OPTIONS[typefaceIdx];
  const activeTracking = TRACKING_OPTIONS[trackingIdx];
  const activeHighlightStyle = HIGHLIGHT_STYLES[styleIdx];
  const activeDiscipline = DISCIPLINE_CHIPS[activeDisciplineIdx];

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const board = boardRef.current;
    const coord = coordRef.current;
    if (!board || !coord) return;
    const rect = board.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    coord.textContent = `X:${String(x).padStart(3, "0")} · Y:${String(y).padStart(3, "0")}`;
  };

  const handleBoardStamp = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, [data-draggable-sticker='true']")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(12, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
    playClick();
    setStamps((prev) => [
      ...prev.slice(-11),
      {
        id: Date.now() + Math.random(),
        xPct,
        yPct,
        glyph: STAMP_GLYPHS[prev.length % STAMP_GLYPHS.length],
        color: activeAccent.hex,
        rotate: Math.round((Math.random() - 0.5) * 32),
      },
    ]);
  };

  const handleResetBoard = () => {
    playToneSwitch();
    setAccentIdx(0);
    setSizeIdx(1);
    setTypefaceIdx(0);
    setTrackingIdx(0);
    setStyleIdx(0);
    setBoldWeight(true);
    setActiveDisciplineIdx(0);
    setStamps([]);
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-studio-dots py-16 lg:py-24 overflow-x-clip"
      aria-label="About Spikey Interactive Canvas"
    >
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Row: Headline Left + Interactive Live Type Inspector Right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4] flex items-center gap-2">
              <span style={{ color: "var(--accent-primary)" }} aria-hidden="true">
                ✳
              </span>
              <span>ABOUT ME · INTERACTIVE ARTBOARD</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-[#111215] dark:text-[#FAF8F4] tracking-[-0.04em] leading-[1.04] mt-3">
              A little curiosity.
              <br />
              A lot of{" "}
              <motion.span
                whileHover={{ rotate: -1.5, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                className="relative inline-block px-3 py-0.5 rounded-xl border-2 border-[#111215] dark:border-white/25 text-[#111215] shadow-[3px_3px_0_#111215] dark:shadow-[3px_3px_0_var(--accent-primary)] transition-colors duration-300 cursor-pointer"
                style={{ backgroundColor: "var(--accent-highlight)" }}
                onClick={() => {
                  playToneSwitch();
                  setAccentIdx((i) => (i + 1) % ACCENT_PRESETS.length);
                }}
                title="Click to cycle accent"
              >
                personality.
                <span aria-hidden="true" className="hidden sm:block absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                <span aria-hidden="true" className="hidden sm:block absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                <span aria-hidden="true" className="hidden sm:block absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                <span aria-hidden="true" className="hidden sm:block absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
              </motion.span>
            </h2>
            <p className="mt-3 text-xs text-[#5A5D66] dark:text-[#A4A8B4]">
              Click properties in the inspector, drag stickers, or tap the canvas to stamp vector sparks.
            </p>
          </motion.div>

          {/* Interactive Live Type Inspector Card */}
          <motion.div
            style={{ y: inspectorY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[350px] rounded-2xl bg-[#111111] text-[#FFFBF5] p-4 border border-white/14 shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-white/15 flex items-center justify-center font-mono-ui text-[10px] font-bold">
                  T
                </span>
                <span className="font-medium">Type inspector</span>
              </div>
              <button
                type="button"
                data-sound-custom="true"
                onClick={handleResetBoard}
                title="Reset artboard controls"
                className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-highlight)] text-[#111215] px-2.5 py-0.5 font-mono-ui text-[10px] font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                <span>Live</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-3 text-[11px]">
              <button
                type="button"
                onClick={() => setTypefaceIdx((i) => (i + 1) % TYPEFACE_OPTIONS.length)}
                className="rounded-lg bg-white/5 hover:bg-white/12 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
                title="Click to cycle typeface"
              >
                <span className="text-white/50">Font</span>
                <span className="font-mono-ui font-medium text-[#A9E6FF]">
                  {activeTypeface.label}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSizeIdx((i) => (i + 1) % SIZE_OPTIONS.length)}
                className="rounded-lg bg-white/5 hover:bg-white/12 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
                title="Click to cycle size"
              >
                <span className="text-white/50">Size</span>
                <span className="font-mono-ui font-medium text-[#DDF35B] tabular-nums">
                  {activeSize.label}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setBoldWeight((b) => !b)}
                className="rounded-lg bg-white/5 hover:bg-white/12 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
                title="Click to toggle weight"
              >
                <span className="text-white/50">Weight</span>
                <span className="font-mono-ui tabular-nums">{boldWeight ? "850" : "600"}</span>
              </button>

              <button
                type="button"
                onClick={() => setStyleIdx((i) => (i + 1) % HIGHLIGHT_STYLES.length)}
                className="rounded-lg bg-white/5 hover:bg-white/12 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
                title="Click to cycle highlight style"
              >
                <span className="text-white/50">Frame</span>
                <span className="font-mono-ui font-medium text-[#FAF8F4]">
                  {activeHighlightStyle}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTrackingIdx((i) => (i + 1) % TRACKING_OPTIONS.length)}
                className="rounded-lg bg-white/5 hover:bg-white/12 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
                title="Click to cycle letter spacing"
              >
                <span className="text-white/50">Tracking</span>
                <span className="font-mono-ui tabular-nums">{activeTracking.label}</span>
              </button>

              <button
                type="button"
                data-sound-custom="true"
                onClick={() => {
                  playToneSwitch();
                  setAccentIdx((i) => (i + 1) % ACCENT_PRESETS.length);
                }}
                className="rounded-lg bg-white/5 hover:bg-white/12 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
                title="Click to cycle accent"
              >
                <span className="text-white/50">Accent</span>
                <span
                  className="font-mono-ui font-semibold"
                  style={{ color: activeAccent.hex }}
                >
                  {activeAccent.name}
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Interactive about.figjam Personal Artboard */}
        <motion.div
          style={{ scale: canvasScale, y: canvasY }}
          className="rounded-3xl border border-[#0F0F0F]/20 dark:border-white/15 bg-white dark:bg-[#161821] p-6 sm:p-10 shadow-[0_12px_36px_rgba(15,15,15,0.05)] relative overflow-hidden transition-colors duration-200"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0F0F0F]/10 dark:border-white/12 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#827C78] dark:text-[#A4A8B4]">
            <span>about.figjam</span>
            <span className="inline-flex items-center gap-3 tabular-nums">
              <span ref={coordRef} className="hidden sm:inline text-[#111215] dark:text-[var(--accent-highlight)]">
                X:000 · Y:000
              </span>
              <span>PERSONAL CANVAS · 01 / 01</span>
            </span>
          </div>

          <div className="text-center pt-6">
            <div className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#827C78] dark:text-[#A4A8B4] mb-4">
              PICK A DISCIPLINE TO PREVIEW CRAFT FOCUS
            </div>

            {/* Interactive Discipline Selector Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              {DISCIPLINE_CHIPS.map((pill, idx) => {
                const isSelected = activeDisciplineIdx === idx;
                return (
                  <motion.button
                    key={pill.id}
                    type="button"
                    onClick={() => setActiveDisciplineIdx(idx)}
                    style={{
                      x: pillXs[idx],
                      y: pill.endY,
                      rotate: isSelected ? 0 : pill.endRotate,
                      backgroundColor: pill.bg,
                      color: pill.ink,
                    }}
                    whileHover={{ scale: 1.07, rotate: 0 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#0F0F0F] px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-shadow ${
                      isSelected
                        ? "shadow-[3px_3px_0_#0F0F0F] ring-2 ring-[#111215] dark:ring-[#FAF8F4]/70 scale-[1.04]"
                        : "shadow-[2px_2px_0_#0F0F0F] opacity-85 hover:opacity-100"
                    }`}
                  >
                    <span aria-hidden="true">{pill.symbol}</span>
                    <span>{pill.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Interactive Dashed Artboard Canvas (Click to Stamp, Drag Stickers) */}
            <motion.div
              ref={boardRef}
              style={{ scale: bubbleScale }}
              onPointerMove={handleBoardPointerMove}
              onClick={handleBoardStamp}
              className="relative max-w-[820px] mx-auto rounded-[32px] border border-dashed border-[#0F0F0F]/25 dark:border-white/20 bg-[#FFFBF5] dark:bg-[#1E212D] bg-artboard-grid px-6 py-11 sm:px-12 sm:py-14 transition-colors duration-200 cursor-crosshair overflow-hidden select-none"
            >
              {/* Discipline-Specific Faint Vector Sketch Illustration Behind Text */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 220"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14] dark:opacity-[0.18]"
                style={{ color: activeAccent.hex }}
              >
                {activeDiscipline.id === "brand" && (
                  <g>
                    <path
                      d="M 40 180 C 140 35, 390 195, 560 45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <line x1="115" y1="62" x2="275" y2="128" stroke="currentColor" strokeDasharray="5 5" strokeWidth="1.8" />
                    <circle cx="115" cy="62" r="5" fill="currentColor" />
                    <circle cx="275" cy="128" r="5" fill="currentColor" />
                    <rect x="460" y="34" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  </g>
                )}
                {activeDiscipline.id === "packaging" && (
                  <g>
                    <polygon points="90,45 145,20 200,45 145,70" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    <polygon points="90,45 145,70 145,130 90,105" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    <polygon points="200,45 145,70 145,130 200,105" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    <rect x="455" y="120" width="84" height="58" rx="6" fill="none" stroke="currentColor" strokeDasharray="6 4" strokeWidth="2" />
                  </g>
                )}
                {activeDiscipline.id === "motion" && (
                  <g>
                    <path d="M 55 170 Q 170 25, 300 110 T 545 45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 6" />
                    <polygon points="300,98 312,110 300,122 288,110" fill="currentColor" />
                    <polygon points="545,35 555,45 545,55 535,45" fill="currentColor" />
                  </g>
                )}
                {activeDiscipline.id === "product" && (
                  <g>
                    <circle cx="110" cy="110" r="58" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="110" cy="110" r="34" fill="none" stroke="currentColor" strokeDasharray="4 4" strokeWidth="2" />
                    <rect x="445" y="45" width="90" height="90" rx="16" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  </g>
                )}
              </svg>

              {/* Click-Stamped Vector Sparks */}
              {stamps.map((stamp) => (
                <motion.span
                  key={stamp.id}
                  initial={{ scale: 0, rotate: stamp.rotate - 35, opacity: 0 }}
                  animate={{ scale: 1, rotate: stamp.rotate, opacity: 0.92 }}
                  transition={{ type: "spring", stiffness: 420, damping: 18 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute text-xl sm:text-2xl font-bold drop-shadow-xs z-10"
                  style={{
                    left: `${stamp.xPct}%`,
                    top: `${stamp.yPct}%`,
                    color: stamp.color,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {stamp.glyph}
                </motion.span>
              ))}

              {/* Draggable Floating Micro Sticker Tags */}
              <motion.div
                data-draggable-sticker="true"
                drag
                dragConstraints={boardRef}
                dragElastic={0.18}
                whileHover={{ scale: 1.08, cursor: "grab" }}
                whileDrag={{ scale: 1.12, rotate: 0, cursor: "grabbing" }}
                onPointerDown={() => playHover()}
                style={{ x: leftTagX, opacity: tagOpacity }}
                className="hidden md:inline-flex items-center gap-1 absolute left-4 top-6 z-20 rotate-[-4deg] rounded-lg border border-[#111215] bg-[#FFEBE4] px-2.5 py-1 font-mono-ui text-[9px] font-bold text-[#111215] shadow-[2px_2px_0_#111215]"
                title="Drag me around the canvas"
              >
                IDEA → EXPERIENCE
              </motion.div>

              <motion.div
                data-draggable-sticker="true"
                drag
                dragConstraints={boardRef}
                dragElastic={0.18}
                whileHover={{ scale: 1.08, cursor: "grab" }}
                whileDrag={{ scale: 1.12, rotate: 0, cursor: "grabbing" }}
                onPointerDown={() => playHover()}
                style={{ x: rightTagX, opacity: tagOpacity, backgroundColor: "var(--accent-highlight)" }}
                className="hidden md:inline-flex items-center gap-1 absolute right-4 bottom-6 z-20 rotate-[3deg] rounded-lg border border-[#111215] px-2.5 py-1 font-mono-ui text-[9px] font-bold text-[#111215] shadow-[2px_2px_0_#111215]"
                title="Drag me around the canvas"
              >
                ✳ MAKE IT HUMAN
              </motion.div>

              <motion.div
                data-draggable-sticker="true"
                drag
                dragConstraints={boardRef}
                dragElastic={0.18}
                whileHover={{ scale: 1.08, cursor: "grab" }}
                whileDrag={{ scale: 1.12, rotate: 0, cursor: "grabbing" }}
                onPointerDown={() => playHover()}
                className="hidden md:inline-flex items-center gap-1 absolute right-6 top-6 z-20 rotate-[4deg] rounded-lg border border-[#111215] bg-[#A9E6FF] px-2.5 py-1 font-mono-ui text-[9px] font-bold text-[#111215] shadow-[2px_2px_0_#111215]"
                title="Drag me around the canvas"
              >
                {activeDiscipline.note}
              </motion.div>

              {/* Main Statement Typographic Lockup Reacting to Every Inspector Control */}
              <p
                className={`relative z-10 ${activeTypeface.cls} ${activeSize.cls} ${activeTracking.cls} ${
                  boldWeight ? "" : "!font-semibold"
                } leading-[1.16] text-[#0F0F0F] dark:text-[#FAF8F4] text-balance transition-all duration-150`}
              >
                I&apos;m Spikey. I turn complex ideas into digital experiences that{" "}
                <motion.span
                  key={`${activeDiscipline.id}-${activeHighlightStyle}`}
                  initial={{ scale: 0.92 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  className={`relative inline-block px-3 py-0.5 transition-all duration-150 ${
                    activeHighlightStyle === "Solid Fill"
                      ? "rounded-xl border-2 border-[#0F0F0F] shadow-[3px_3px_0_rgba(15,15,15,0.3)]"
                      : activeHighlightStyle === "Vector Box"
                        ? "rounded-sm border-2 border-dashed"
                        : "rounded-md -skew-x-6"
                  }`}
                  style={
                    activeHighlightStyle === "Vector Box"
                      ? {
                          borderColor: activeAccent.hex,
                          color: activeAccent.hex,
                          backgroundColor: "transparent",
                        }
                      : {
                          backgroundColor: activeAccent.hex,
                          color: activeAccent.ink,
                        }
                  }
                >
                  {activeDiscipline.phrase}
                  {activeHighlightStyle === "Vector Box" && (
                    <>
                      <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                      <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                      <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                      <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                    </>
                  )}
                </motion.span>
              </p>

              <div className="relative z-10 mt-5 inline-flex items-center gap-1.5 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#6E6C6A] dark:text-[#A4A8B4]">
                <span aria-hidden="true" style={{ color: activeAccent.hex }}>✳</span>
                <span>Click canvas anywhere to stamp sparks · Drag tags</span>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#0F0F0F]/10 dark:border-white/12 flex flex-wrap items-center justify-between gap-3 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#827C78] dark:text-[#A4A8B4]">
            <div className="flex items-center gap-3">
              <span>COMPOSITION READY</span>
              {stamps.length > 0 && (
                <button
                  type="button"
                  onClick={() => setStamps([])}
                  className="rounded-full border border-[#111215]/20 dark:border-white/20 px-2.5 py-0.5 text-[9px] font-bold text-[#111215] dark:text-[#FAF8F4] hover:bg-[var(--accent-highlight)] hover:text-[#111215] cursor-pointer transition-colors"
                >
                  Clear {stamps.length} stamps
                </button>
              )}
            </div>
            <span className="text-[#0F0F0F] dark:text-[#FAF8F4] font-semibold tabular-nums">
              {compositionPct}%
            </span>
          </div>
        </motion.div>

        {/* Centered More about me button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={onGoAbout}
            className="group inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2026] dark:hover:bg-[var(--accent-highlight)] pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold text-white dark:text-[#111215] shadow-[0_10px_24px_rgba(17,18,21,0.14)] transition-all cursor-pointer"
          >
            <span>More about me</span>
            <span
              className="w-7 h-7 rounded-full text-[#111215] flex items-center justify-center transition-transform group-hover:translate-x-0.5"
              style={{ backgroundColor: "var(--accent-highlight)" }}
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
