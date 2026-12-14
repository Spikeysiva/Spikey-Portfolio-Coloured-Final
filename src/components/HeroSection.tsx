import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Film, Pipette, Plus } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { OrbitPortraitCard } from "./OrbitPortraitCard";
import RotatingText from "./RotatingText";
import { DirectionAwareGroup, DirectionAwareItem } from "./DirectionAwareSelection";
import {
  AtmosphereId,
  AtmosphereTheme,
  CURATED_CUSTOM_SWATCHES,
} from "../utils/theme";
import { playToneSwitch } from "../utils/sound";

interface HeroSectionProps {
  atmosphere: AtmosphereTheme;
  atmospheres: AtmosphereTheme[];
  onChangeAtmosphere: (id: AtmosphereId) => void;
  onAddAtmosphere: (hex: string, customLabel?: string) => void;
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
  atmospheres,
  onChangeAtmosphere,
  onAddAtmosphere,
  onCollaborate,
  onGoAbout,
  onExploreWork,
  onOpenShowreel,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const pickerWrapRef = useRef<HTMLDivElement>(null);
  const colorInputRef = useRef<HTMLInputElement>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const copyY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const portraitY = useTransform(smoothScroll, [0, 1], [0, -32]);

  useEffect(() => {
    if (!paletteOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (pickerWrapRef.current && !pickerWrapRef.current.contains(e.target as Node)) {
        setPaletteOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onEsc);
    };
  }, [paletteOpen]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full bg-studio-dots pt-8 pb-16 lg:pt-12 lg:pb-22 overflow-x-clip"
    >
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
                style={{ color: atmosphere.lightTextColor }}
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
              accentColor={atmosphere.primary}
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

              {/* Smooth Saturated Role Capsule */}
              <div className="mt-7 w-full max-w-[440px]">
                <DirectionAwareItem
                  id="hero-role"
                  paddingClass="p-1 -m-1 w-full block"
                  fillTint={atmosphere.softTint}
                >
                  <div
                    className="rounded-2xl px-6 h-[58px] sm:h-[64px] shadow-[0_14px_30px_rgba(17,18,21,0.12)] flex items-center overflow-hidden transition-colors duration-300"
                    style={{
                      backgroundColor: atmosphere.primary,
                      border:
                        atmosphere.onPrimary === "#111215"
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
                        mainClassName="font-display text-xl sm:text-[26px] md:text-[28px] leading-[1.1] tracking-[-0.03em] whitespace-nowrap"
                        style={{ color: atmosphere.onPrimary }}
                      />
                    </div>
                  </div>
                </DirectionAwareItem>
              </div>
            </DirectionAwareGroup>

            {/* Compact Single-Row ATMOSPHERE Switcher + Curated/Custom Popover */}
            <div ref={pickerWrapRef} className="relative mt-5 w-full">
              <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#111215]/12 dark:border-white/14 bg-white/80 dark:bg-[#161822]/85 backdrop-blur-sm px-2.5 py-1.5 shadow-xs">
                <span className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4] pl-1 pr-0.5">
                  ATMOSPHERE:
                </span>

                {atmospheres.map((item) => {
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
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                        active
                          ? "bg-[#111215] dark:bg-[#FFFDF7] text-white dark:text-[#111215] border-[#111215] dark:border-[#FFFDF7] shadow-xs"
                          : "bg-[#FAF8F4] dark:bg-[#1E222E] text-[#5A5D66] dark:text-[#A4A8B4] border-[#111215]/10 dark:border-white/10 hover:border-[#111215]/35 dark:hover:border-white/35 hover:text-[#111215] dark:hover:text-[#FAF8F4]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/20"
                        style={{ backgroundColor: item.dot }}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                {/* Compact Dashed "+ Add" Swatch Popover Trigger */}
                <button
                  type="button"
                  data-sound-custom="true"
                  aria-expanded={paletteOpen}
                  onClick={() => {
                    playToneSwitch();
                    setPaletteOpen((open) => !open);
                  }}
                  title="Pick studio swatch or custom colour"
                  aria-label="Pick studio swatch or custom colour"
                  className={`inline-flex items-center gap-1 rounded-full border border-dashed px-2.5 py-1 font-mono-ui text-[10.5px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    paletteOpen
                      ? "border-[#111215] dark:border-[var(--accent-highlight)] bg-[var(--accent-highlight)] text-[#111215]"
                      : "border-[#111215]/35 dark:border-white/35 hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] bg-transparent text-[#111215]/80 dark:text-white/85 hover:text-[#111215] dark:hover:text-[var(--accent-highlight)]"
                  }`}
                >
                  <Plus className="w-3 h-3" />
                  <span>Add</span>
                </button>
              </div>

              {/* Sleek Curated Swatches + Native Spectrum Picker Popover */}
              <AnimatePresence>
                {paletteOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full mt-2 z-30 rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] p-3 shadow-[6px_6px_0_#111215] dark:shadow-[6px_6px_0_var(--accent-highlight)] flex flex-col gap-2.5 min-w-[248px]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-ui text-[9.5px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
                        STUDIO SWATCHES
                      </span>
                      <span
                        className="font-mono-ui text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-[#111215]/6 dark:bg-white/10 text-[#111215] dark:text-[#FAF8F4]"
                      >
                        {atmosphere.primary}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {CURATED_CUSTOM_SWATCHES.map((swatch) => {
                        const selected =
                          atmosphere.primary.toUpperCase() === swatch.hex.toUpperCase();
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            data-sound-custom="true"
                            title={swatch.label}
                            aria-label={`Apply ${swatch.label} atmosphere`}
                            onClick={() => {
                              playToneSwitch();
                              onAddAtmosphere(swatch.hex, swatch.label);
                            }}
                            className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                              selected
                                ? "border-[#111215] dark:border-white scale-110 ring-2 ring-[var(--accent-highlight)]"
                                : "border-[#111215]/25 dark:border-white/25 hover:scale-110"
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                        );
                      })}

                      <button
                        type="button"
                        data-sound-custom="true"
                        onClick={() => {
                          playToneSwitch();
                          colorInputRef.current?.click();
                        }}
                        title="Open custom colour wheel"
                        aria-label="Open custom colour wheel"
                        className="ml-auto inline-flex items-center gap-1 rounded-full border border-[#111215]/20 dark:border-white/25 bg-[#FAF8F4] dark:bg-[#1E222E] hover:bg-[var(--accent-highlight)] hover:text-[#111215] px-2.5 py-1 font-mono-ui text-[10px] font-bold text-[#111215] dark:text-[#FAF8F4] cursor-pointer transition-colors"
                      >
                        <Pipette className="w-3 h-3" />
                        <span>Wheel</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <input
                ref={colorInputRef}
                type="color"
                aria-label="Choose custom atmosphere colour"
                value={atmosphere.primary}
                onChange={(e) => onAddAtmosphere(e.target.value)}
                className="sr-only"
              />
            </div>

            {/* Secondary Kicker + Lead Narrative */}
            <div className="mt-7">
              <div
                className="font-mono-ui text-[11px] uppercase tracking-[0.14em] font-bold transition-colors duration-300 dark:!text-[var(--accent-highlight)]"
                style={{ color: atmosphere.secondary }}
              >
                CRAFTED FOR TENSION &amp; RHYTHM.
              </div>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.65] text-[#5A5D66] dark:text-[#B4B9C6] max-w-[46ch]">
                I build sharp brand identities, tactile packaging &amp; print design, and kinetic 2D
                motion &amp; video edits designed to never blend into the background.
              </p>
            </div>

            {/* Black View Archive Pill with Dynamic Highlight Circle + Clean Showreel Button */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2026] dark:hover:bg-[var(--accent-highlight)] pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold text-white dark:text-[#111215] shadow-[0_12px_26px_rgba(17,18,21,0.16)] transition-all cursor-pointer whitespace-nowrap"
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
                className="inline-flex items-center gap-2 rounded-full border border-[#111215]/14 dark:border-white/20 bg-white dark:bg-[#171A23] hover:border-[#111215]/45 dark:hover:border-[var(--accent-highlight)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#111215] dark:text-[#FAF8F4] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
              >
                <Film
                  className="w-4 h-4 transition-colors duration-300 dark:!text-[var(--accent-highlight)]"
                  style={{
                    color: atmosphere.lightTextColor,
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
