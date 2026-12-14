import React, { useRef } from "react";
import { ArrowRight, Film } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { OrbitPortraitCard } from "./OrbitPortraitCard";
import RotatingText from "./RotatingText";
import { DirectionAwareGroup, DirectionAwareItem } from "./DirectionAwareSelection";
import { ATMOSPHERE_LIST, AtmosphereId, AtmosphereTheme } from "../utils/theme";
import { playToneSwitch } from "../utils/sound";

interface HeroSectionProps {
  atmosphere: AtmosphereTheme;
  onChangeAtmosphere: (id: AtmosphereId) => void;
  onCollaborate: () => void;
  onGoAbout: () => void;
  onExploreWork: () => void;
  onOpenShowreel: () => void;
}

const ROLES = [
  "Graphic & Brand Designer",
  "Motion & 2D Animator",
  "Packaging & Print Artist",
  "Video Editor & Illustrator",
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  atmosphere,
  onChangeAtmosphere,
  onCollaborate,
  onGoAbout,
  onExploreWork,
  onOpenShowreel,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const copyY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const portraitY = useTransform(smoothScroll, [0, 1], [0, -32]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full bg-studio-dots pt-8 pb-16 lg:pt-12 lg:pb-22 overflow-x-clip"
    >
      {/* Subtle ambient atmosphere radial warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full opacity-30 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: atmosphere.softTint }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column — Editorial Studio Typography & Live Atmosphere Switcher */}
          <motion.div
            style={{ y: copyY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start will-change-transform"
          >
            {/* Unboxed Clean Mono Location & Availability Line */}
            <div className="font-mono-ui text-[11px] uppercase tracking-[0.16em] flex flex-wrap items-center gap-2">
              <span
                className="font-bold transition-colors duration-300 dark:!text-[var(--accent-highlight)]"
                style={{ color: atmosphere.id === "lime" ? "#111215" : atmosphere.primary }}
              >
                CHENNAI STUDIO
              </span>
              <span className="text-[#5A5D66] dark:text-[#A4A8B4]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#5A5D66] dark:text-[#A4A8B4]">BOOKING Q1/Q2 2026</span>
            </div>

            <DirectionAwareGroup
              defaultActiveId="hero-name"
              accentColor="#2563EB"
              className="w-full flex flex-col items-start"
            >
              {/* Oversized Hey, I'm Spikey. */}
              <h1 className="font-display text-[clamp(3.1rem,5.8vw,4.9rem)] leading-[0.96] tracking-[-0.045em] text-[#111215] dark:text-[#FAF8F4] mt-4 flex flex-col items-start gap-1.5">
                <DirectionAwareItem id="hero-greeting" paddingClass="px-2 -mx-2 py-0.5">
                  <span>Hey, I&apos;m</span>
                </DirectionAwareItem>
                <DirectionAwareItem id="hero-name" paddingClass="px-2 -mx-2 py-0.5">
                  <span>Spikey.</span>
                </DirectionAwareItem>
              </h1>

              {/* Smooth Saturated Role Capsule matching Screenshot 1 */}
              <div className="mt-7 w-full max-w-[440px]">
                <DirectionAwareItem
                  id="hero-role"
                  paddingClass="p-1 -m-1 w-full block"
                  fillTint="rgba(37, 99, 235, 0.06)"
                >
                  <div
                    className="rounded-2xl px-6 h-[58px] sm:h-[64px] shadow-[0_14px_30px_rgba(17,18,21,0.12)] flex items-center overflow-hidden transition-colors duration-300"
                    style={{
                      backgroundColor: atmosphere.primary,
                      border:
                        atmosphere.id === "lime"
                          ? "2px solid #111215"
                          : "1px solid rgba(17,18,21,0.08)",
                    }}
                  >
                    <div className="w-full h-[36px] sm:h-[40px] overflow-hidden flex items-center">
                      <RotatingText
                        texts={ROLES}
                        auto
                        rotationInterval={2600}
                        effect="slide"
                        mainClassName={`font-display text-xl sm:text-[26px] md:text-[28px] leading-[1.1] tracking-[-0.03em] whitespace-nowrap ${
                          atmosphere.id === "lime" ? "text-[#111215]" : "text-white"
                        }`}
                      />
                    </div>
                  </div>
                </DirectionAwareItem>
              </div>
            </DirectionAwareGroup>

            {/* Interactive ATMOSPHERE Switcher matching Screenshot 1 */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4] mr-1">
                ATMOSPHERE:
              </span>
              {ATMOSPHERE_LIST.map((item) => {
                const active = item.id === atmosphere.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-sound-custom="true"
                    aria-pressed={active}
                    onClick={() => {
                      playToneSwitch();
                      onChangeAtmosphere(item.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                      active
                        ? "bg-[#111215] dark:bg-[#FFFDF7] text-white dark:text-[#111215] border-[#111215] dark:border-[#FFFDF7] shadow-xs"
                        : "bg-white dark:bg-[#171A23] text-[#5A5D66] dark:text-[#A4A8B4] border-[#111215]/12 dark:border-white/15 hover:border-[#111215]/40 dark:hover:border-white/40 hover:text-[#111215] dark:hover:text-[#FAF8F4]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: item.dot }}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Cobalt Kicker + Lead Narrative */}
            <div className="mt-7">
              <div
                className="font-mono-ui text-[11px] uppercase tracking-[0.14em] font-bold transition-colors duration-300 dark:!text-[#7CC8FF]"
                style={{ color: atmosphere.secondary }}
              >
                CRAFTED FOR TENSION &amp; RHYTHM.
              </div>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.65] text-[#5A5D66] dark:text-[#B4B9C6] max-w-[46ch]">
                I build sharp brand identities, tactile packaging &amp; print design, and kinetic 2D
                motion &amp; video edits designed to never blend into the background.
              </p>
            </div>

            {/* Black View Archive Pill with Acid Lime Circle + Clean Showreel Button */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2026] dark:hover:bg-[#C8F542] pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold text-white dark:text-[#111215] shadow-[0_12px_26px_rgba(17,18,21,0.16)] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>View archive</span>
                <span
                  className="w-8 h-8 rounded-full text-[#111215] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ backgroundColor: atmosphere.highlight }}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenShowreel}
                className="inline-flex items-center gap-2 rounded-full border border-[#111215]/14 dark:border-white/20 bg-white dark:bg-[#171A23] hover:border-[#111215]/45 dark:hover:border-[#C8F542] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#111215] dark:text-[#FAF8F4] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
              >
                <Film
                  className="w-4 h-4 transition-colors duration-300"
                  style={{
                    color: atmosphere.id === "lime" ? "#111215" : atmosphere.primary,
                  }}
                />
                <span>Watch showreel</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column — Crisp Orbit Portrait Card */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <OrbitPortraitCard
              atmosphere={atmosphere}
              onGoAbout={onGoAbout}
              onCollaborate={onCollaborate}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
