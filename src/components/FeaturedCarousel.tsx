import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { FEATURED_PROJECTS, PortfolioProject } from "../data/portfolioData";
import { ArtworkSvg } from "./ArtworkSvg";
import { playHover } from "../utils/sound";

interface FeaturedCarouselProps {
  onOpenProject: (project: PortfolioProject) => void;
  onViewAll: () => void;
}

const PROJECT_STATS = [
  {
    value: "80+",
    target: 80,
    suffix: "+",
    color: "#C8F542",
    textColor: "#111215",
    title: "Projects shipped",
    sub: "Clear, cohesive brand & print work",
  },
  {
    value: "11",
    target: 11,
    suffix: "",
    color: "#FF4820",
    textColor: "#FFFDF7",
    title: "Creative services",
    sub: "Identity, packaging, catalogs & motion",
  },
  {
    value: "5+",
    target: 5,
    suffix: "+",
    color: "#A9E6FF",
    textColor: "#111215",
    title: "Years of studio craft",
    sub: "From CMYK print to 4K reels",
  },
  {
    value: "24h",
    target: 24,
    suffix: "h",
    color: "#1D4ED8",
    textColor: "#FFFDF7",
    title: "Brief response window",
    sub: "Direct creative collaboration",
  },
];

const AnimatedStatNumber: React.FC<{
  target: number;
  suffix: string;
  color: string;
  textColor: string;
}> = ({ target, suffix, color, textColor }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 680;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.max(1, Math.round(eased * target)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="inline-block rounded-xl border-2 border-[#111215] px-3.5 py-1 font-display text-3xl sm:text-4xl tracking-[-0.04em] tabular-nums shadow-[2px_2px_0_#111215]"
      style={{ backgroundColor: color, color: textColor }}
    >
      {display}
      {suffix}
    </div>
  );
};

interface GlassFolderFanProps {
  projects: PortfolioProject[];
  imgErrors: Record<string, boolean>;
  onImageError: (id: string) => void;
  onOpenProject: (project: PortfolioProject) => void;
}

const FAN_LAYOUT = [
  { x: -206, y: 26, rotate: -18, scale: 0.91, z: 12 },
  { x: -104, y: 8, rotate: -9, scale: 0.96, z: 16 },
  { x: 0, y: 0, rotate: 0, scale: 1, z: 22 },
  { x: 104, y: 8, rotate: 9, scale: 0.96, z: 16 },
  { x: 206, y: 26, rotate: 18, scale: 0.91, z: 12 },
];

const CARD_BADGE_COLORS = [
  { bg: "#FF4820", ink: "#FFFDF7" },
  { bg: "#C8F542", ink: "#111215" },
  { bg: "#A9E6FF", ink: "#111215" },
  { bg: "#1D4ED8", ink: "#FFFDF7" },
  { bg: "#FFEBE4", ink: "#111215" },
];

const GlassFolderFanShowcase: React.FC<GlassFolderFanProps> = ({
  projects,
  imgErrors,
  onImageError,
  onOpenProject,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number>(2);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setIsCompact(el.clientWidth < 680);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 88%", "center 55%"],
  });
  const fanProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    restDelta: 0.001,
  });

  const spread = useTransform(fanProgress, [0, 1], [0.32, 1]);
  const [spreadFactor, setSpreadFactor] = useState(1);

  useEffect(() => {
    const unsub = spread.on("change", (v) => setSpreadFactor(v));
    return () => unsub();
  }, [spread]);

  const activeCardIdx = hoveredIdx ?? focusedIdx;
  const activeProject = projects[activeCardIdx] ?? projects[2];

  return (
    <div
      ref={stageRef}
      className="relative max-w-[960px] mx-auto pt-10 pb-4 mb-8 select-none"
    >
      {/* Ambient Atmosphere Soft Glow behind the Enlarged Folder */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[680px] h-[340px] rounded-full opacity-35 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: "var(--accent-primary)" }}
      />

      {/* Enlarged Stage Container matching Reference Image 2 + Site Palette */}
      <div className="relative mx-auto w-full max-w-[540px] sm:max-w-[780px] h-[390px] sm:h-[485px] flex items-end justify-center">
        {/* Back Folder Shell in crisp Studio Surface with hard tactile shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 w-[350px] sm:w-[560px] h-[270px] sm:h-[345px] rounded-[34px] border-2 border-[#111215] dark:border-white/25 shadow-[10px_10px_0_#111215] dark:shadow-[10px_10px_0_var(--accent-highlight)] z-[5] transition-colors duration-300"
          style={{ backgroundColor: "var(--accent-soft)" }}
        />

        {/* 5 Larger Fanned Project Cards */}
        <div className="relative z-20 w-full h-full flex items-end justify-center pb-16 sm:pb-20">
          {projects.slice(0, 5).map((project, idx) => {
            const base = FAN_LAYOUT[idx] ?? FAN_LAYOUT[2];
            const badge = CARD_BADGE_COLORS[idx % CARD_BADGE_COLORS.length];
            const isElevated =
              hoveredIdx === idx || (hoveredIdx === null && focusedIdx === idx);
            const showFallback = !project.image || !!imgErrors[project.id];

            const mobileScale = isCompact ? 0.54 : 1;
            const tx = base.x * spreadFactor * mobileScale;
            const rot = base.rotate * spreadFactor;
            const ty =
              base.y * spreadFactor +
              (hoveredIdx === idx ? -54 : isElevated ? -24 : 0);

            return (
              <motion.button
                key={project.id}
                type="button"
                onMouseEnter={() => {
                  playHover();
                  setHoveredIdx(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => onOpenProject(project)}
                aria-label={`Open ${project.title} project`}
                animate={{
                  x: tx,
                  y: ty,
                  rotate: hoveredIdx === idx ? rot * 0.4 : rot,
                  scale: hoveredIdx === idx ? 1.08 : base.scale,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group absolute bottom-16 sm:bottom-20 w-[176px] sm:w-[244px] h-[238px] sm:h-[316px] rounded-[24px] overflow-hidden border-2 border-[#111215] dark:border-white/25 bg-[#16171C] shadow-[0_18px_36px_rgba(17,18,21,0.28)] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                style={{
                  zIndex: hoveredIdx === idx ? 45 : base.z,
                  transformOrigin: "bottom center",
                }}
              >
                {!showFallback ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={() => onImageError(project.id)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <ArtworkSvg type={project.artType} accent={project.accent} />
                )}

                {/* Gradient Scrim & Studio Card Metadata */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111215]/92 via-[#111215]/20 to-black/25 p-3.5 sm:p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-lg border border-[#111215] px-2 py-0.5 font-mono-ui text-[9px] sm:text-[10px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: badge.bg, color: badge.ink }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {project.play ? (
                      <span
                        className="w-7 h-7 rounded-full border border-[#111215] text-[#111215] flex items-center justify-center shadow"
                        style={{ backgroundColor: "var(--accent-highlight)" }}
                      >
                        <Play className="w-3 h-3 fill-current ml-0.5" />
                      </span>
                    ) : (
                      <span className="font-mono-ui text-[10px] text-white/85 tabular-nums">
                        {project.year}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="font-display text-base sm:text-lg text-[#FFFDF7] leading-tight">
                      {project.title}
                    </div>
                    <div className="font-mono-ui text-[9px] sm:text-[10px] text-white/75 truncate mt-0.5">
                      {project.category}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Front Translucent Frosted Cream Glass Folder Pocket Matched to Studio Design & Colors */}
        <div className="pointer-events-none absolute bottom-0 w-[372px] sm:w-[596px] h-[212px] sm:h-[262px] z-30">
          {/* Stepped Top-Left Folder Tab Ear in Atmosphere Highlight */}
          <div
            className="w-[164px] sm:w-[218px] h-8 sm:h-9 rounded-t-[20px] border-t-2 border-x-2 border-[#111215] dark:border-white/25 px-4 flex items-center gap-2 transition-colors duration-300"
            style={{
              backgroundColor: "var(--accent-highlight)",
            }}
          >
            <span className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#111215]">
              ARCHIVE · 05 FILES
            </span>
          </div>

          {/* Main Translucent Frosted Paper-Glass Pocket Body */}
          <div className="pointer-events-auto relative -mt-[2px] w-full h-[182px] sm:h-[228px] rounded-b-[32px] rounded-tr-[32px] bg-[#FFFDF7]/85 dark:bg-[#171A23]/88 backdrop-blur-xl border-2 border-[#111215] dark:border-white/25 p-5 sm:p-8 flex flex-col justify-between shadow-[0_24px_50px_rgba(17,18,21,0.24)] overflow-hidden transition-colors duration-200">
            {/* Specular Glass Highlight Top Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/70 dark:bg-white/20"
            />

            {/* Top Info Strip inside Pocket */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
                  {activeProject.category} · {activeProject.year}
                </div>
                <div className="font-display text-lg sm:text-2xl text-[#111215] dark:text-[#FAF8F4] tracking-tight mt-0.5">
                  {activeProject.title}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenProject(activeProject)}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111215] px-3.5 py-1.5 font-mono-ui text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#111215] shadow-[2px_2px_0_#111215] hover:-translate-y-0.5 transition-all cursor-pointer"
                style={{ backgroundColor: "var(--accent-highlight)" }}
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Studio Bar + Interactive Card Focus Dots */}
            <div className="flex items-center justify-between gap-4 pt-3.5 border-t border-[#111215]/14 dark:border-white/14">
              <div className="flex items-center gap-2.5 text-[#111215] dark:text-[#FAF8F4]">
                <span
                  className="w-6 h-6 rounded-full border border-[#111215] flex items-center justify-center text-[11px] font-bold transition-colors duration-300"
                  style={{
                    backgroundColor: "var(--accent-primary)",
                    color: "var(--accent-on-primary)",
                  }}
                >
                  &gt;
                </span>
                <span className="font-display text-sm sm:text-base tracking-tight">
                  spikey.studio
                </span>
              </div>

              <div className="flex items-center gap-1.5 rounded-full bg-[#111215] border border-[#111215] dark:border-white/20 px-3 py-1.5">
                {projects.slice(0, 5).map((p, idx) => {
                  const selected = activeCardIdx === idx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setFocusedIdx(idx);
                        setHoveredIdx(null);
                      }}
                      aria-label={`Focus ${p.title}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        selected ? "w-6" : "w-2 bg-white/40 hover:bg-white/75"
                      }`}
                      style={
                        selected
                          ? { backgroundColor: "var(--accent-highlight)" }
                          : undefined
                      }
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4] mt-6">
        Hover or click any fanned card to inspect · Open full case study inside
      </p>
    </div>
  );
};

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({
  onOpenProject,
  onViewAll,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const statsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: statsProgress } = useScroll({
    target: statsRef,
    offset: ["start 92%", "center 60%"],
  });
  const statsY = useTransform(statsProgress, [0, 1], [18, 0]);

  return (
    <section
      id="featured-work"
      className="w-full bg-studio-dots text-[#111215] dark:text-[#FAF8F4] py-16 lg:py-24 overflow-x-clip"
      aria-label="Selected Work"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Index Micro Header */}
        <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4] pb-6 border-b border-[#111215]/10 dark:border-white/12">
          <span>SPIKEY.STUDIO / SELECTED FILES</span>
          <span>2026</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 mb-4"
        >
          <div className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4] flex items-center gap-2">
            <span style={{ color: "var(--accent-primary)" }} aria-hidden="true">
              ✳
            </span>
            <span>SELECTED WORK</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] tracking-[-0.03em] leading-[1.04] text-[#111215] dark:text-[#FAF8F4] mt-3">
            Work that feels
            <br />
            <span
              className="inline-block px-3.5 py-0.5 rounded-2xl border-2 border-[#111215] dark:border-white/25 text-[#111215] shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-primary)] mt-1 transition-colors duration-300"
              style={{ backgroundColor: "var(--accent-highlight)" }}
            >
              different.
            </span>
          </h2>
        </motion.div>

        {/* Enlarged Frosted Studio Folder Fan Showcase */}
        <GlassFolderFanShowcase
          projects={FEATURED_PROJECTS}
          imgErrors={imgErrors}
          onImageError={(id) => setImgErrors((prev) => ({ ...prev, [id]: true }))}
          onOpenProject={onOpenProject}
        />

        {/* View all projects button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
          className="mt-8 flex justify-center relative z-30"
        >
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[#C8F542] text-[#FFFDF7] dark:text-[#111215] pl-6 pr-2.5 py-2.5 text-xs sm:text-sm font-semibold shadow-[0_10px_24px_rgba(17,18,21,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span>View all projects</span>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#111215]"
              style={{ backgroundColor: "var(--accent-highlight)" }}
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </motion.div>

        {/* PROJECT STATS Row */}
        <motion.div
          ref={statsRef}
          style={{ y: statsY }}
          className="mt-16 pt-12 border-t border-[#111215]/10 dark:border-white/12"
        >
          <div className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4] flex items-center gap-2">
            <span style={{ color: "var(--accent-primary)" }} aria-hidden="true">
              ✳
            </span>
            <span>PROJECT STATS</span>
          </div>
          <p className="text-sm text-[#5A5D66] dark:text-[#A4A8B4] mt-2.5">
            Thoughtful design, tactile systems and work built to ship cleanly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
            {PROJECT_STATS.map((stat, idx) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[#111215]/14 dark:border-white/15 bg-white dark:bg-[#171A23] p-6 shadow-[0_10px_28px_rgba(17,18,21,0.04)] transition-colors duration-200"
              >
                <AnimatedStatNumber
                  target={stat.target}
                  suffix={stat.suffix}
                  color={stat.color}
                  textColor={stat.textColor}
                />
                <div className="text-sm font-semibold text-[#111215] dark:text-[#FAF8F4] mt-4">
                  {stat.title}
                </div>
                <div className="text-xs text-[#5A5D66] dark:text-[#A4A8B4] mt-1">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
