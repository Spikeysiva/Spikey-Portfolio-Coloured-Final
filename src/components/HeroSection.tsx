import React from "react";
import { ArrowRight, Film } from "lucide-react";
import { motion } from "motion/react";
import { OrbitPortraitCard } from "./OrbitPortraitCard";
import RotatingText from "./RotatingText";
import { DirectionAwareGroup, DirectionAwareItem } from "./DirectionAwareSelection";

interface HeroSectionProps {
  onCollaborate: () => void;
  onGoAbout: () => void;
  onExploreWork: () => void;
  onOpenShowreel: () => void;
}

const ROLES = [
  "Graphic Designer",
  "Brand Architect",
  "Motion Director",
  "Creative Technologist",
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCollaborate,
  onGoAbout,
  onExploreWork,
  onOpenShowreel,
}) => {
  return (
    <section
      id="home"
      className="relative w-full bg-studio-dots pt-8 pb-16 lg:pt-10 lg:pb-20 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column — Exact Font Style + Direction-Aware Selection Interaction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            {/* Available pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F0F0F]/18 bg-white px-3.5 py-1.5 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F] shadow-xs">
              <span className="text-[#FF4D9D]" aria-hidden="true">
                ✦
              </span>
              <span>AVAILABLE FOR SELECT PROJECTS</span>
            </div>

            <DirectionAwareGroup
              defaultActiveId="hero-name"
              accentColor="#2563EB"
              className="w-full flex flex-col items-start"
            >
              {/* Oversized Hey, I'm Spikey. */}
              <h1 className="font-display text-[clamp(3.1rem,5.8vw,4.9rem)] leading-[0.96] tracking-[-0.045em] text-[#0F0F0F] mt-5 flex flex-col items-start gap-1.5">
                <DirectionAwareItem id="hero-greeting" paddingClass="px-2 -mx-2 py-0.5">
                  <span>Hey, I&apos;m</span>
                </DirectionAwareItem>
                <DirectionAwareItem id="hero-name" paddingClass="px-2 -mx-2 py-0.5">
                  <span>Spikey.</span>
                </DirectionAwareItem>
              </h1>

              {/* Signature Hot-Pink Role Banner — fixed height & overflow-hidden so sliding text never jumps outside */}
              <div className="mt-8 w-full max-w-[440px]">
                <DirectionAwareItem
                  id="hero-role"
                  paddingClass="p-1 -m-1 w-full block"
                  fillTint="rgba(37, 99, 235, 0.08)"
                >
                  <div className="rounded-2xl border-2 border-[#0F0F0F] bg-[#FF4D9D] px-5 h-[58px] sm:h-[64px] shadow-[5px_5px_0_#0F0F0F] flex items-center overflow-hidden">
                    <div className="w-full h-[36px] sm:h-[40px] overflow-hidden flex items-center">
                      <RotatingText
                        texts={ROLES}
                        auto
                        rotationInterval={2600}
                        effect="slide"
                        mainClassName="font-display text-xl sm:text-[26px] md:text-[28px] leading-[1.1] text-[#0F0F0F] tracking-[-0.03em] whitespace-nowrap"
                      />
                    </div>
                  </div>
                </DirectionAwareItem>
              </div>

              {/* Design That Feels Human subcopy */}
              <div className="mt-8">
                <DirectionAwareItem id="hero-tagline" paddingClass="px-2 -mx-2 py-0.5">
                  <div className="font-mono-ui text-[11px] uppercase tracking-[0.14em] text-[#0F0F0F] font-semibold">
                    DESIGN THAT FEELS HUMAN.
                  </div>
                </DirectionAwareItem>
                <p className="mt-2 text-sm sm:text-[15px] leading-[1.6] text-[#6E6767] max-w-[44ch]">
                  I blend visual storytelling with modern code, transforming complex ideas into
                  stunning digital experiences.
                </p>
              </div>
            </DirectionAwareGroup>

            {/* Explore my work pill CTA + Watch Showreel */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-3 rounded-full border border-[#0F0F0F]/25 bg-white hover:bg-[#DDF35B] hover:border-[#0F0F0F] pl-5 pr-2 py-2 text-sm font-semibold text-[#0F0F0F] shadow-xs transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Explore my work</span>
                <span className="w-8 h-8 rounded-full bg-[#FF4D9D] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenShowreel}
                className="inline-flex items-center gap-2 rounded-full border border-[#0F0F0F]/20 bg-white/80 hover:border-[#0F0F0F] px-4 py-2.5 text-xs font-semibold text-[#0F0F0F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Film className="w-3.5 h-3.5 text-[#FF4D9D]" />
                <span>Showreel</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column — Mavvi FigJam Artboard Card with Spikey Portrait & Orbiting Tools */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <OrbitPortraitCard onGoAbout={onGoAbout} onCollaborate={onCollaborate} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
