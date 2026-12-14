import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  FolderCheck,
  Layers,
  Play,
} from "lucide-react";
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
    index: "01",
    tag: "DELIVERED",
    target: 80,
    suffix: "+",
    accent: "var(--accent-highlight)",
    inkOnAccent: "#111215",
    icon: FolderCheck,
    title: "Projects shipped",
    sub: "Clear, cohesive brand & print work",
  },
  {
    index: "02",
    tag: "DISCIPLINES",
    target: 11,
    suffix: "",
    accent: "var(--accent-primary)",
    inkOnAccent: "var(--accent-on-primary)",
    icon: Layers,
    title: "Creative services",
    sub: "Identity, packaging, catalogs & motion",
  },
  {
    index: "03",
    tag: "EXPERIENCE",
    target: 5,
    suffix: "+",
    accent: "#A9E6FF",
    inkOnAccent: "#111215",
    icon: Compass,
    title: "Years of studio craft",
    sub: "From CMYK print to 4K reels",
  },
  {
    index: "04",
    tag: "TURNAROUND",
    target: 24,
    suffix: "h",
    accent: "var(--accent-secondary)",
    inkOnAccent: "#FFFDF7",
    icon: Clock,
    title: "Brief response window",
    sub: "Direct creative collaboration",
  },
];

const AnimatedStatNumber: React.FC<{
  target: number;
  suffix: string;
  accent: string;
}> = ({ target, suffix, accent }) => {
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
    <div ref={ref} className="relative inline-flex items-baseline gap-1 mt-3">
      <span className="font-display text-4xl sm:text-[46px] leading-none tracking-[-0.045em] text-[#111215] dark:text-[#FAF8F4] tabular-nums">
        {display}
        {suffix}
      </span>
      <span
        aria-hidden="true"
        className="w-2.5 h-2.5 rounded-full border border-[#111215] dark:border-white/25 -translate-y-1 transition-colors duration-300"
        style={{ backgroundColor: accent }}
      />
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
  { x: -222, y: 34, rotate: -16, scale: 0.9, z: 12 },
  { x: -112, y: 10, rotate: -8, scale: 0.95, z: 16 },
  { x: 0, y: 0, rotate: 0, scale: 1, z: 22 },
  { x: 112, y: 10, rotate: 8, scale: 0.95, z: 16 },
  { x: 222, y: 34, rotate: 16, scale: 0.9, z: 12 },
];

const CARD_BADGE_COLORS = [
  { bg: "var(--accent-primary)", ink: "var(--accent-on-primary)" },
  { bg: "var(--accent-highlight)", ink: "#111215" },
  { bg: "#A9E6FF", ink: "#111215" },
  { bg: "var(--accent-secondary)", ink: "#FFFDF7" },
  { bg: "var(--accent-soft)", ink: "#111215" },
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

  const spread = useTransform(fanProgress, [0, 1], [0.35, 1]);
  const [spreadFactor, setSpreadFactor] = useState(1);

  useEffect(() => {
    const unsub = spread.on("change", (v) => setSpreadFactor(v));
    return () => unsub();
  }, [spread]);

  const deckCount = Math.min(5, projects.length);
  const activeCardIdx = hoveredIdx ?? focusedIdx;
  const activeProject = projects[activeCardIdx] ?? projects[2] ?? projects[0];

  const stepDeck = (delta: number) => {
    const next = (focusedIdx + delta + deckCount) % deckCount;
    setFocusedIdx(next);
    setHoveredIdx(null);
  };

  return (
    <div
      ref={stageRef}
      className="relative max-w-[980px] mx-auto pt-8 pb-4 mb-6 select-none"
    >
      {/* Subtle Ambient Atmosphere Aura Behind Fanned Deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[660px] h-[280px] rounded-full opacity-28 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: "var(--accent-primary)" }}
      />

      {/* Open Unobstructed 5-Card Fanned Deck Stage */}
      <div className="relative mx-auto w-full max-w-[540px] sm:max-w-[820px] h-[310px] sm:h-[395px] flex items-end justify-center">
        <div className="relative z-20 w-full h-full flex items-end justify-center pb-5 sm:pb-6">
          {projects.slice(0, 5).map((project, idx) => {
            const base = FAN_LAYOUT[idx] ?? FAN_LAYOUT[2];
            const badge = CARD_BADGE_COLORS[idx % CARD_BADGE_COLORS.length];
            const isHovered = hoveredIdx === idx;
            const isActive = activeCardIdx === idx;
            const showFallback = !project.image || !!imgErrors[project.id];

            const mobileScale = isCompact ? 0.54 : 1;
            const tx = base.x * spreadFactor * mobileScale;
            const rot = base.rotate * spreadFactor;
            const ty =
              base.y * spreadFactor + (isHovered ? -36 : isActive ? -16 : 0);

            return (
              <motion.button
                key={project.id}
                type="button"
                onMouseEnter={() => {
                  playHover();
                  setHoveredIdx(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => {
                  if (isActive) {
                    onOpenProject(project);
                  } else {
                    setFocusedIdx(idx);
                  }
                }}
                aria-label={`Open ${project.title} project`}
                animate={{
                  x: tx,
                  y: ty,
                  rotate: isHovered ? rot * 0.25 : isActive ? rot * 0.45 : rot,
                  scale: isHovered ? 1.08 : isActive ? 1.03 : base.scale,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className={`group absolute bottom-5 sm:bottom-6 w-[178px] sm:w-[248px] h-[256px] sm:h-[344px] rounded-[26px] overflow-hidden border-2 bg-[#16171C] cursor-pointer text-left transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isActive
                    ? "border-[var(--accent-highlight)] shadow-[0_26px_54px_rgba(17,18,21,0.42)]"
                    : "border-[#111215] dark:border-white/25 shadow-[0_18px_36px_rgba(17,18,21,0.28)]"
                }`}
                style={{
                  zIndex: isHovered ? 45 : isActive ? 34 : base.z,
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

                {/* Crisp Editorial Scrim & Full Card Typography */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111215]/95 via-[#111215]/25 to-black/25 p-4 sm:p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-lg border border-[#111215] px-2.5 py-0.5 font-mono-ui text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider"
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
                    <div className="font-mono-ui text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-white/75 truncate">
                      {project.category}
                    </div>
                    <div className="font-display text-lg sm:text-xl text-[#FFFDF7] leading-tight mt-0.5">
                      {project.title}
                    </div>
                    <div
                      className={`mt-2.5 pt-2 border-t border-white/15 flex items-center justify-between font-mono-ui text-[9.5px] uppercase tracking-wider transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <span style={{ color: "var(--accent-highlight)" }}>Open case study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FFFDF7]" />
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Sleek Open Studio Index Bar (no heavy box overlapping cards) */}
      <div className="relative z-30 max-w-[600px] mx-auto mt-3 pt-4 border-t border-[#111215]/12 dark:border-white/12 flex flex-wrap items-center justify-between gap-3 px-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepDeck(-1)}
            aria-label="Previous project"
            className="w-8 h-8 rounded-full border border-[#111215]/18 dark:border-white/20 bg-[#FFFDF7] dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 px-1.5">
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
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    selected
                      ? "w-6"
                      : "w-1.5 bg-[#111215]/25 dark:bg-white/30 hover:bg-[#111215]/55 dark:hover:bg-white/65"
                  }`}
                  style={
                    selected ? { backgroundColor: "var(--accent-highlight)" } : undefined
                  }
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepDeck(1)}
            aria-label="Next project"
            className="w-8 h-8 rounded-full border border-[#111215]/18 dark:border-white/20 bg-[#FFFDF7] dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4] hidden sm:inline">
            {String(activeCardIdx + 1).padStart(2, "0")} · {activeProject.title}
          </span>
          <button
            type="button"
            onClick={() => onOpenProject(activeProject)}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111215] px-3.5 py-1.5 font-mono-ui text-[10px] font-bold uppercase tracking-wider text-[#111215] shadow-[3px_3px_0_#111215] dark:shadow-[3px_3px_0_var(--accent-primary)] hover:-translate-y-0.5 transition-all cursor-pointer"
            style={{ backgroundColor: "var(--accent-highlight)" }}
          >
            <span>Inspect case study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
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
            className="inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[var(--accent-highlight)] text-[#FFFDF7] dark:text-[#111215] pl-6 pr-2.5 py-2.5 text-xs sm:text-sm font-semibold shadow-[0_10px_24px_rgba(17,18,21,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer"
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
            {PROJECT_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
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
                  className="group relative rounded-2xl border-2 border-[#111215] dark:border-white/20 bg-[#FFFDF7] dark:bg-[#161923] overflow-hidden shadow-[5px_5px_0_#111215] dark:shadow-[5px_5px_0_var(--accent-highlight)] transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
                >
                  {/* Top Crisp Color Accent Bar */}
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full transition-colors duration-300"
                    style={{ backgroundColor: stat.accent }}
                  />

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-ui text-[9.5px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4] font-semibold">
                          {stat.index} · {stat.tag}
                        </span>
                        <span
                          className="w-8 h-8 rounded-lg border border-[#111215] flex items-center justify-center transition-transform duration-200 group-hover:rotate-6"
                          style={{
                            backgroundColor: stat.accent,
                            color: stat.inkOnAccent,
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                      </div>

                      <AnimatedStatNumber
                        target={stat.target}
                        suffix={stat.suffix}
                        accent={stat.accent}
                      />
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#111215]/10 dark:border-white/10">
                      <div className="text-sm font-bold text-[#111215] dark:text-[#FAF8F4]">
                        {stat.title}
                      </div>
                      <div className="text-xs text-[#5A5D66] dark:text-[#A4A8B4] mt-1 leading-relaxed">
                        {stat.sub}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
