import React, { useState } from "react";
import { Film, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  CATEGORY_PROJECTS,
  PortfolioProject,
  SERVICE_CATEGORIES,
  ServiceCategory,
} from "../data/portfolioData";
import { ArtworkSvg } from "./ArtworkSvg";
import { playHover } from "../utils/sound";
import RotatingText from "./RotatingText";

interface ShowcaseSectionProps {
  onOpenProject: (project: PortfolioProject) => void;
  onOpenShowreel: () => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  onOpenProject,
  onOpenShowreel,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("Logo Design");
  const [projectIndex, setProjectIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const items = CATEGORY_PROJECTS[selectedCategory];
  const current = items[projectIndex] ?? items[0];
  const showFallback = !current.image || imgErrors[current.id];

  const handleCategoryChange = (cat: ServiceCategory) => {
    setSelectedCategory(cat);
    setProjectIndex(0);
  };

  const prev = () => setProjectIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setProjectIndex((i) => (i + 1) % items.length);

  return (
    <section
      className="w-full bg-[#FFF4F7] border-b border-[#0F0F0F]/10 py-16 lg:py-24"
      aria-label="Services and Discipline Showcase"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[#FF4D9D] flex items-center gap-2">
              <span aria-hidden="true">✳</span>
              <span>Disciplines Index</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#0F0F0F] mt-2 tracking-[-0.03em] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Things I&apos;ve</span>
              <RotatingText
                texts={["Made", "Designed", "Crafted", "Directed"]}
                highlight
                highlightColor="#DDF35B"
                effect="slide"
                staggerFrom="last"
                staggerDuration={0.025}
                rotationInterval={2600}
                pauseOnHover
                splitLevelClassName="overflow-hidden pb-0.5"
              />
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-2 rounded-full border border-[#0F0F0F] bg-white hover:bg-[#0F0F0F] text-[#0F0F0F] hover:text-[#FFFBF5] px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Film className="w-3.5 h-3.5 text-[#FF4D9D]" />
            Watch Studio Showreel
          </button>
        </div>

        {/* Interactive Discipline Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SERVICE_CATEGORIES.map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? "bg-[#0F0F0F] text-[#DDF35B] border-[#0F0F0F] font-semibold"
                    : "bg-white text-[#6E6767] border-[#0F0F0F]/15 hover:border-[#0F0F0F] hover:text-[#0F0F0F]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Active Category Project Preview Card */}
        <div
          onMouseEnter={() => playHover()}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl border-2 border-[#0F0F0F] bg-white overflow-hidden shadow-[6px_6px_0_#0F0F0F]"
        >
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[320px] bg-[#0F0F0F] border-b-2 lg:border-b-0 lg:border-r-2 border-[#0F0F0F]">
            {!showFallback ? (
              <img
                src={current.image}
                alt={current.title}
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((prev) => ({ ...prev, [current.id]: true }))}
                className="w-full h-full object-cover"
              />
            ) : (
              <ArtworkSvg type={current.artType} accent={current.accent} />
            )}
            <div className="absolute bottom-4 left-4 font-mono-ui text-xs text-[#FFFBF5] bg-[#0F0F0F]/85 backdrop-blur-md px-3 py-1 rounded-full">
              {current.category} · {current.year}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono-ui text-xs text-[#827C78] mb-2">
                {current.tags.join(" · ")}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#0F0F0F] tracking-tight">
                {current.title}
              </h3>
              <p className="text-sm font-semibold text-[#FF4D9D] mt-1">{current.subtitle}</p>
              <p className="text-sm sm:text-[15px] text-[#6E6767] leading-relaxed mt-4">
                {current.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-5 border-t border-[#0F0F0F]/10">
              <button
                type="button"
                onClick={() => onOpenProject(current)}
                className="inline-flex items-center gap-2 rounded-full bg-[#DDF35B] hover:bg-[#0F0F0F] text-[#0F0F0F] hover:text-[#FFFBF5] border border-[#0F0F0F] font-bold text-xs sm:text-sm px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Case Study
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center rounded-full border border-[#0F0F0F]/20 bg-[#FFFBF5] overflow-hidden">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous project in category"
                  className="p-2 text-[#0F0F0F] hover:bg-[#DDF35B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-3 font-mono-ui text-xs text-[#0F0F0F] tabular-nums font-medium">
                  {String(projectIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project in category"
                  className="p-2 text-[#0F0F0F] hover:bg-[#DDF35B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
