import React, { useMemo, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { ALL_PROJECTS, PortfolioProject } from "../data/portfolioData";
import { ArtworkSvg } from "./ArtworkSvg";
import { ShowcaseSection } from "./ShowcaseSection";
import { FlowingCurveRibbon } from "./FlowingCurveRibbon";
import { playHover } from "../utils/sound";

interface ProjectsPageProps {
  onOpenProject: (project: PortfolioProject) => void;
  onOpenShowreel: () => void;
}

const FILTER_GROUPS = [
  "All",
  "Brand & Logo",
  "Motion & Video",
  "Packaging & Print",
  "Digital & Code",
] as const;

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onOpenProject,
  onOpenShowreel,
}) => {
  const [filter, setFilter] = useState<(typeof FILTER_GROUPS)[number]>("All");
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (filter === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.filterGroup === filter);
  }, [filter]);

  return (
    <div className="relative w-full bg-studio-dots overflow-x-clip">
      <FlowingCurveRibbon variant="works" />

      <section className="relative z-10 py-12 pb-16">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-10 pb-8 border-b border-[#111215]/12 dark:border-white/12">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#111215]/15 dark:border-white/18 bg-white dark:bg-[#171A23] px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#111215] dark:text-[#FAF8F4]">
              <span className="text-[var(--accent-primary)]" aria-hidden="true">
                ✳
              </span>
              <span>SELECTED WORK · PROJECT ARCHIVE</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl text-[#111215] dark:text-[#FAF8F4] mt-4 tracking-[-0.03em] leading-[0.98]">
              Made with{" "}
              <span className="inline-block bg-[var(--accent-highlight)] text-[#111215] px-3 py-0.5 rounded-xl border-2 border-[#111215] dark:border-white/25 transition-colors duration-300">
                curiosity.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#6E6767] dark:text-[#A4A8B4] mt-4 max-w-[56ch]">
              A curated collection of brand identities, motion graphics, packaging systems, and
              design-engineered web builds.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_GROUPS.map((group) => {
                const active = group === filter;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setFilter(group)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      active
                        ? "bg-[#111215] dark:bg-[var(--accent-highlight)] text-[var(--accent-highlight)] dark:text-[#111215] border-[#111215] dark:border-[var(--accent-highlight)]"
                        : "bg-white dark:bg-[#171A23] text-[#6E6767] dark:text-[#A4A8B4] border-[#111215]/15 dark:border-white/15 hover:border-[#111215] dark:hover:border-white/40 hover:text-[#111215] dark:hover:text-[#FAF8F4]"
                    }`}
                  >
                    {group}
                    {group === "All" ? ` (${ALL_PROJECTS.length})` : ""}
                  </button>
                );
              })}
            </div>

            <div className="font-mono-ui text-xs text-[#6E6767] dark:text-[#A4A8B4] tabular-nums">
              Showing {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
              {filter !== "All" ? ` · ${filter}` : ""}
            </div>
          </div>

          {/* Archive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const showFallback = !project.image || imgErrors[project.id];
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => playHover()}
                  onClick={() => onOpenProject(project)}
                  className="group text-left rounded-3xl overflow-hidden border-2 border-[#111215] dark:border-white/20 bg-white dark:bg-[#171A23] shadow-[5px_5px_0_#111215] dark:shadow-[5px_5px_0_var(--accent-highlight)] hover:shadow-[8px_8px_0_var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-[#111215] border-b-2 border-[#111215] dark:border-white/15">
                    {!showFallback ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <ArtworkSvg type={project.artType} accent={project.accent} />
                    )}

                    {project.play && (
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[var(--accent-highlight)] border border-[#111215] text-[#111215] flex items-center justify-center shadow">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-mono-ui text-[11px] text-[#6E6767] dark:text-[#A4A8B4] flex items-center gap-1.5">
                        <span className="font-bold text-[#111215] dark:text-[#FAF8F4] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      <h2 className="font-display text-xl text-[#111215] dark:text-[#FAF8F4] group-hover:text-[var(--accent-primary)] transition-colors mt-2">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#6E6767] dark:text-[#A4A8B4] mt-1.5 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-5 pt-3 border-t border-[#111215]/10 dark:border-white/10 text-xs text-[#6E6767] dark:text-[#A4A8B4]">
                      <span>{project.tags.slice(0, 2).join(" · ")}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#111215] dark:text-[#FAF8F4] group-hover:text-[var(--accent-primary)]">
                        View project
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12-Discipline Interactive Workbench */}
      <ShowcaseSection
        transparentBg
        onOpenProject={onOpenProject}
        onOpenShowreel={onOpenShowreel}
      />
    </div>
  );
};
