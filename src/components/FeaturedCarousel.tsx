import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { FEATURED_PROJECTS, PortfolioProject } from "../data/portfolioData";
import { ArtworkSvg } from "./ArtworkSvg";
import { playHover } from "../utils/sound";

interface FeaturedCarouselProps {
  onOpenProject: (project: PortfolioProject) => void;
  onViewAll: () => void;
}

const FOLDER_THEMES = [
  { shell: "#FF4D9D", tabText: "#0F0F0F", pillA: "#FFC9E2", pillB: "#DDF35B", tabAlign: "justify-start" },
  { shell: "#DDF35B", tabText: "#0F0F0F", pillA: "#FFC9E2", pillB: "#A9E6FF", tabAlign: "sm:pl-44" },
  { shell: "#A9E6FF", tabText: "#0F0F0F", pillA: "#DDF35B", pillB: "#FFC9E2", tabAlign: "sm:pl-80" },
  { shell: "#FF4D9D", tabText: "#0F0F0F", pillA: "#A9E6FF", pillB: "#DDF35B", tabAlign: "justify-end" },
  { shell: "#DDF35B", tabText: "#0F0F0F", pillA: "#FFC9E2", pillB: "#A9E6FF", tabAlign: "sm:pl-36" },
];

const PROJECT_STATS = [
  {
    value: "80+",
    target: 80,
    suffix: "+",
    color: "#DDF35B",
    title: "Projects shipped",
    sub: "Clear, cohesive brand & digital work",
  },
  {
    value: "12",
    target: 12,
    suffix: "",
    color: "#FF4D9D",
    title: "Creative disciplines",
    sub: "Identity, packaging, motion & code",
  },
  {
    value: "5+",
    target: 5,
    suffix: "+",
    color: "#A9E6FF",
    title: "Years of studio craft",
    sub: "From print pre-press to 4K reels",
  },
  {
    value: "24h",
    target: 24,
    suffix: "h",
    color: "#FF4D9D",
    title: "Brief response window",
    sub: "Direct creative collaboration",
  },
];

const AnimatedStatNumber: React.FC<{
  target: number;
  suffix: string;
  color: string;
}> = ({ target, suffix, color }) => {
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
      className="inline-block rounded-xl border-2 border-[#0F0F0F] px-3.5 py-1 font-display text-3xl sm:text-4xl tracking-[-0.04em] tabular-nums text-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F]"
      style={{ backgroundColor: color }}
    >
      {display}
      {suffix}
    </div>
  );
};

interface StickyFolderCardProps {
  project: PortfolioProject;
  idx: number;
  total: number;
  showFallback: boolean;
  onImageError: (id: string) => void;
  onOpenProject: (project: PortfolioProject) => void;
}

const StickyFolderCard: React.FC<StickyFolderCardProps> = ({
  project,
  idx,
  total,
  showFallback,
  onImageError,
  onOpenProject,
}) => {
  const num = String(idx + 1).padStart(2, "0");
  const theme = FOLDER_THEMES[idx % FOLDER_THEMES.length];
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 120px", "end 120px"],
  });
  const targetScale = idx < total - 1 ? 1 - (total - 1 - idx) * 0.015 : 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const yShift = useTransform(scrollYProgress, [0, 1], [0, idx < total - 1 ? -10 : 0]);

  return (
    <div
      ref={cardRef}
      className="lg:sticky"
      style={{
        top: `${78 + idx * 18}px`,
        zIndex: 10 + idx,
      }}
    >
      <motion.article
        style={{ scale, y: yShift, transformOrigin: "top center" }}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => playHover()}
        className="group"
      >
        {/* Staggered Folder Tab matching light canvas */}
        <div className={`flex ${theme.tabAlign}`}>
          <div
            className="inline-flex items-center gap-2 rounded-t-2xl border-t-2 border-x-2 border-[#0F0F0F] px-5 py-2 font-mono-ui text-[11px] font-bold tracking-wider uppercase"
            style={{ backgroundColor: theme.shell, color: theme.tabText }}
          >
            <span aria-hidden="true">▤</span>
            <span>PROJECT {num}</span>
          </div>
        </div>

        {/* Vibrant Folder Body */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => onOpenProject(project)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenProject(project);
            }
          }}
          className="rounded-3xl border-2 border-[#0F0F0F] p-2.5 sm:p-3.5 transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] shadow-[0_18px_40px_rgba(15,15,15,0.12)]"
          style={{ backgroundColor: theme.shell }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
            {/* Left Ivory Info Sheet */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FFFBF5] text-[#0F0F0F] p-6 sm:p-7 flex flex-col justify-between border border-[#0F0F0F]/15">
              <div>
                <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.12em] text-[#827C78]">
                  <span>YEAR</span>
                  <span className="font-bold text-[#0F0F0F] tabular-nums">
                    {project.year}
                  </span>
                </div>
                <div className="text-xs text-[#6E6767] mt-1 pb-3 border-b border-[#0F0F0F]/10">
                  {project.category} · {project.filterGroup}
                </div>

                <h3 className="font-display text-2xl sm:text-[28px] uppercase tracking-[-0.02em] text-[#0F0F0F] mt-4">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6767] leading-relaxed mt-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  <span
                    className="rounded-lg border border-[#0F0F0F]/20 px-2.5 py-1 font-mono-ui text-[11px] font-semibold text-[#0F0F0F] tabular-nums"
                    style={{ backgroundColor: theme.pillA }}
                  >
                    {project.deliverables.length} deliverables
                  </span>
                  <span
                    className="rounded-lg border border-[#0F0F0F]/20 px-2.5 py-1 font-mono-ui text-[11px] font-semibold text-[#0F0F0F]"
                    style={{ backgroundColor: theme.pillB }}
                  >
                    {project.duration || project.year}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-[#0F0F0F] group-hover:bg-[#FF4D9D] text-[#FFFBF5] px-4 py-2 text-xs font-semibold transition-colors">
                  <span>View project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Right Full-Bleed Artwork Window */}
            <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[290px] rounded-2xl overflow-hidden bg-[#141414] border border-[#0F0F0F]/20">
              {!showFallback ? (
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  referrerPolicy="no-referrer"
                  onError={() => onImageError(project.id)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <ArtworkSvg type={project.artType} accent={project.accent} />
              )}

              <div className="absolute top-3 right-3 rounded-full bg-[#0F0F0F]/85 backdrop-blur-sm border border-white/15 px-3 py-1 font-mono-ui text-[10px] text-[#FFFBF5]">
                ✳ ARTWORK
              </div>

              {project.play && (
                <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#DDF35B] border border-[#0F0F0F] text-[#0F0F0F] flex items-center justify-center shadow-lg">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({
  onOpenProject,
  onViewAll,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* Selected Work Section matching White/Studio-Dots Canvas — overflow-x-clip keeps position:sticky intact */}
      <section
        id="featured-work"
        className="w-full bg-studio-dots text-[#0F0F0F] py-16 lg:py-24 border-t border-[#0F0F0F]/8 overflow-x-clip"
        aria-label="Selected Work"
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Top Index Micro Header */}
          <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#827C78] pb-6 border-b border-[#0F0F0F]/10">
            <span>SPIKEY.STUDIO / SELECTED FILES</span>
            <span>2026</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 mb-12"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0F0F0F]/15 bg-white px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]">
              <span className="text-[#FF4D9D]" aria-hidden="true">
                ✳
              </span>
              <span>SELECTED WORK</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] tracking-[-0.03em] leading-[1.04] text-[#0F0F0F] mt-4">
              Work that feels
              <br />
              <span className="inline-block bg-[#DDF35B] px-3 py-0.5 rounded-xl border-2 border-[#0F0F0F] shadow-[3px_3px_0_#0F0F0F] mt-1">
                different.
              </span>
            </h2>
          </motion.div>

          {/* Sticky Stacked Vibrant Folder-Tab Project Cards */}
          <div className="space-y-8 lg:space-y-14 pb-6 lg:pb-10">
            {FEATURED_PROJECTS.map((project, idx) => (
              <StickyFolderCard
                key={project.id}
                project={project}
                idx={idx}
                total={FEATURED_PROJECTS.length}
                showFallback={!project.image || !!imgErrors[project.id]}
                onImageError={(id) => setImgErrors((prev) => ({ ...prev, [id]: true }))}
                onOpenProject={onOpenProject}
              />
            ))}
          </div>

          {/* View all projects button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45 }}
            className="mt-10 flex justify-center relative z-30"
          >
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#0F0F0F] bg-white hover:bg-[#DDF35B] text-[#0F0F0F] px-6 py-3 text-xs sm:text-sm font-semibold shadow-[4px_4px_0_#0F0F0F] transition-colors cursor-pointer"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* PROJECT STATS Row */}
          <div className="mt-16 pt-12 border-t border-[#0F0F0F]/10">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0F0F0F]/15 bg-white px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]">
              <span className="text-[#FF4D9D]" aria-hidden="true">
                ✳
              </span>
              <span>PROJECT STATS</span>
            </div>
            <p className="text-sm text-[#6E6767] mt-3">
              Thoughtful design, flexible systems and work built to go live.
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
                  className="rounded-2xl border-2 border-[#0F0F0F]/18 bg-white p-6 shadow-xs"
                >
                  <AnimatedStatNumber
                    target={stat.target}
                    suffix={stat.suffix}
                    color={stat.color}
                  />
                  <div className="text-sm font-semibold text-[#0F0F0F] mt-4">
                    {stat.title}
                  </div>
                  <div className="text-xs text-[#6E6767] mt-1">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
