import React, { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";

interface AboutCanvasSectionProps {
  onGoAbout: () => void;
}

const ACCENT_PRESETS = [
  { name: "Acid Lime", hex: "#C8F542", ink: "#111215" },
  { name: "Solar Flare", hex: "#FF4820", ink: "#FFFFFF" },
  { name: "Ultramarine", hex: "#1D4ED8", ink: "#FFFFFF" },
] as const;

const SIZE_OPTIONS = [
  { label: "42 px", cls: "text-2xl sm:text-3xl" },
  { label: "56 px", cls: "text-2xl sm:text-[38px]" },
  { label: "64 px", cls: "text-3xl sm:text-[42px]" },
] as const;

const TOOLKIT_PILLS = [
  {
    symbol: "✳",
    label: "Logo & Brand ID",
    bg: "#C8F542",
    ink: "#111215",
    startX: 36,
    endRotate: -2,
    endY: 4,
  },
  {
    symbol: "◎",
    label: "Packaging & Print",
    bg: "#A9E6FF",
    ink: "#111215",
    startX: 12,
    endRotate: 1,
    endY: -3,
  },
  {
    symbol: "✦",
    label: "Video & 2D Motion",
    bg: "#FFEBE4",
    ink: "#111215",
    startX: -12,
    endRotate: -1,
    endY: -3,
  },
  {
    symbol: "◆",
    label: "Product & Illustration",
    bg: "#FF4820",
    ink: "#FFFFFF",
    startX: -36,
    endRotate: 2,
    endY: 4,
  },
];

export const AboutCanvasSection: React.FC<AboutCanvasSectionProps> = ({ onGoAbout }) => {
  const [accentIdx, setAccentIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [compositionPct, setCompositionPct] = useState(100);

  const sectionRef = useRef<HTMLElement>(null);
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

  const canvasScale = useTransform(smoothProgress, [0, 1], [0.93, 1]);
  const canvasY = useTransform(smoothProgress, [0, 1], [32, 0]);
  const inspectorY = useTransform(smoothProgress, [0, 1], [24, -6]);
  const leftTagX = useTransform(smoothProgress, [0.15, 0.9], [-28, 0]);
  const rightTagX = useTransform(smoothProgress, [0.15, 0.9], [28, 0]);
  const tagOpacity = useTransform(smoothProgress, [0.1, 0.75], [0.25, 1]);
  const bubbleScale = useTransform(smoothProgress, [0.2, 1], [0.96, 1]);

  const pill0X = useTransform(smoothProgress, [0, 1], [TOOLKIT_PILLS[0].startX, 0]);
  const pill1X = useTransform(smoothProgress, [0, 1], [TOOLKIT_PILLS[1].startX, 0]);
  const pill2X = useTransform(smoothProgress, [0, 1], [TOOLKIT_PILLS[2].startX, 0]);
  const pill3X = useTransform(smoothProgress, [0, 1], [TOOLKIT_PILLS[3].startX, 0]);
  const pillXs = [pill0X, pill1X, pill2X, pill3X];

  const activeAccent = ACCENT_PRESETS[accentIdx];
  const activeSize = SIZE_OPTIONS[sizeIdx];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-studio-dots py-16 lg:py-24 overflow-x-clip"
      aria-label="About Spikey Interactive Canvas"
    >
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Row: Headline Left + Dark Type Inspector Floating Card Right */}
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
              <span>ABOUT ME</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-[#111215] dark:text-[#FAF8F4] tracking-[-0.04em] leading-[1.04] mt-3">
              A little curiosity.
              <br />
              A lot of{" "}
              <motion.span
                initial={{ scale: 0.88, rotate: -2 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.12 }}
                className="relative inline-block px-3 py-0.5 rounded-xl border-2 border-[#111215] dark:border-white/25 text-[#111215] shadow-[3px_3px_0_#111215] dark:shadow-[3px_3px_0_var(--accent-primary)] transition-colors duration-300"
                style={{ backgroundColor: "var(--accent-highlight)" }}
              >
                personality.
                <span aria-hidden="true" className="hidden sm:block absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                <span aria-hidden="true" className="hidden sm:block absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                <span aria-hidden="true" className="hidden sm:block absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
                <span aria-hidden="true" className="hidden sm:block absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#111215]" />
              </motion.span>
            </h2>
            <p className="mt-3 text-xs text-[#5A5D66] dark:text-[#A4A8B4]">
              Scroll to bring the design to life
            </p>
          </motion.div>

          {/* Dark Type Inspector Card matching video 00:08 */}
          <motion.div
            style={{ y: inspectorY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[320px] rounded-2xl bg-[#111111] text-[#FFFBF5] p-4 border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-white/15 flex items-center justify-center font-mono-ui text-[10px] font-bold">
                  T
                </span>
                <span className="font-medium">Type inspector</span>
              </div>
              <span className="rounded-full bg-[#DDF35B]/20 text-[#DDF35B] px-2 py-0.5 font-mono-ui text-[10px]">
                Ready
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-3 text-[11px]">
              <div className="rounded-lg bg-white/5 px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-white/50">Typeface</span>
                <span className="font-mono-ui font-medium">Bricolage</span>
              </div>

              <button
                type="button"
                onClick={() => setSizeIdx((i) => (i + 1) % SIZE_OPTIONS.length)}
                className="rounded-lg bg-white/5 hover:bg-white/10 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
                title="Click to cycle size"
              >
                <span className="text-white/50">Size</span>
                <span className="font-mono-ui font-medium text-[#DDF35B] tabular-nums">
                  {activeSize.label}
                </span>
              </button>

              <div className="rounded-lg bg-white/5 px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-white/50">Weight</span>
                <span className="font-mono-ui tabular-nums">850</span>
              </div>

              <div className="rounded-lg bg-white/5 px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-white/50">Leading</span>
                <span className="font-mono-ui tabular-nums">108%</span>
              </div>

              <div className="rounded-lg bg-white/5 px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-white/50">Tracking</span>
                <span className="font-mono-ui tabular-nums">-6%</span>
              </div>

              <button
                type="button"
                onClick={() => setAccentIdx((i) => (i + 1) % ACCENT_PRESETS.length)}
                className="rounded-lg bg-white/5 hover:bg-white/10 px-2.5 py-1.5 flex items-center justify-between cursor-pointer transition-colors"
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

        {/* Full-Width about.figjam Personal Canvas animated by scroll */}
        <motion.div
          style={{ scale: canvasScale, y: canvasY }}
          className="rounded-3xl border border-[#0F0F0F]/20 dark:border-white/15 bg-white dark:bg-[#161821] p-6 sm:p-10 shadow-[0_12px_36px_rgba(15,15,15,0.05)] relative overflow-hidden transition-colors duration-200"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0F0F0F]/10 dark:border-white/12 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#827C78] dark:text-[#A4A8B4]">
            <span>about.figjam</span>
            <span>PERSONAL CANVAS · 01 / 01</span>
          </div>

          <div className="text-center pt-6">
            <div className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#827C78] dark:text-[#A4A8B4] mb-4">
              MY DESIGN TOOLKIT
            </div>

            {/* Colorful FigJam Pills Arc spreading cleanly on scroll */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              {TOOLKIT_PILLS.map((pill, idx) => (
                <motion.span
                  key={pill.label}
                  style={{
                    x: pillXs[idx],
                    y: pill.endY,
                    rotate: pill.endRotate,
                    backgroundColor: pill.bg,
                    color: pill.ink,
                  }}
                  whileHover={{ scale: 1.06, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0F0F0F] px-3.5 py-1.5 text-xs font-semibold shadow-[2px_2px_0_#0F0F0F]"
                >
                  <span aria-hidden="true">{pill.symbol}</span>
                  <span>{pill.label}</span>
                </motion.span>
              ))}
            </div>

            {/* Central Dashed/Outlined Speech Canvas */}
            <motion.div
              style={{ scale: bubbleScale }}
              className="relative max-w-[780px] mx-auto rounded-[32px] border border-dashed border-[#0F0F0F]/25 dark:border-white/20 bg-[#FFFBF5] dark:bg-[#1E212D] px-6 py-10 sm:px-12 sm:py-12 transition-colors duration-200"
            >
              {/* Side floating micro sticky tags */}
              <motion.span
                style={{ x: leftTagX, opacity: tagOpacity }}
                className="hidden md:inline-block absolute -left-6 top-8 rotate-[-4deg] rounded-lg border border-[#111215] bg-[#FFEBE4] px-2.5 py-1 font-mono-ui text-[9px] font-bold text-[#111215]"
              >
                IDEA → EXPERIENCE
              </motion.span>
              <motion.span
                style={{ x: rightTagX, opacity: tagOpacity }}
                className="hidden md:inline-block absolute -right-5 bottom-8 rotate-[3deg] rounded-lg border border-[#111215] bg-[#C8F542] px-2.5 py-1 font-mono-ui text-[9px] font-bold text-[#111215]"
              >
                ✳ MAKE IT HUMAN
              </motion.span>

              <p
                className={`font-display ${activeSize.cls} leading-[1.12] tracking-[-0.03em] text-[#0F0F0F] dark:text-[#FAF8F4] text-balance`}
              >
                I&apos;m Spikey. I turn complex ideas into digital experiences that{" "}
                <motion.span
                  whileInView={{ scale: [0.92, 1.04, 1] }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block px-3 py-0.5 rounded-xl border-2 border-[#0F0F0F] transition-colors duration-150"
                  style={{
                    backgroundColor: activeAccent.hex,
                    color: activeAccent.ink,
                  }}
                >
                  feel human.
                </motion.span>
              </p>
            </motion.div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#0F0F0F]/10 dark:border-white/12 flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#827C78] dark:text-[#A4A8B4]">
            <span>COMPOSITION READY</span>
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
            className="group inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2026] dark:hover:bg-[#C8F542] pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold text-white dark:text-[#111215] shadow-[0_10px_24px_rgba(17,18,21,0.14)] transition-all cursor-pointer"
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
