import React from "react";
import { ArrowUp, Film, Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import { RoutePath } from "./Navbar";
import { ATMOSPHERES, AtmosphereTheme } from "../utils/theme";
import { ThemeSwitch } from "./ThemeSwitch";

interface StudioFooterProps {
  activePath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onCollaborate: () => void;
  onOpenShowreel: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  themeMode: "light" | "dark";
  onToggleTheme: () => void;
  atmosphere?: AtmosphereTheme;
}

export const StudioFooter: React.FC<StudioFooterProps> = ({
  activePath,
  onNavigate,
  onCollaborate,
  onOpenShowreel,
  soundOn,
  onToggleSound,
  themeMode,
  onToggleTheme,
  atmosphere = ATMOSPHERES.solar,
}) => {
  const isDark = themeMode === "dark";
  const cutoutFill = isDark ? "#0D0E12" : "#FAF8F4";

  // Adapt footer surface, ink, strokes, and highlights to match active Atmosphere color toggle
  const footerBg = atmosphere.primary;
  const isLightInk = atmosphere.footerUseLightControls;
  const isWarmLightBg = atmosphere.onPrimary === "#111215";

  const footerInk = atmosphere.footerInk;
  const footerInkMuted = atmosphere.footerInkMuted;
  const footerBorderSubtle = atmosphere.footerBorderSubtle;

  const sparkleColor = atmosphere.highlight;
  const secondaryTint = atmosphere.secondary === "#1D4ED8" ? "#A9E6FF" : atmosphere.secondary;
  const mascotStroke = isWarmLightBg ? "#111215" : atmosphere.primary;
  const glassesStroke = isWarmLightBg ? atmosphere.highlight : "#C8F542";
  const keyframeStroke = isWarmLightBg ? "#111215" : atmosphere.highlight;

  const actionCircleBg = isLightInk ? "#FAF8F4" : "#111215";
  const actionCircleIcon = atmosphere.primary;

  const ctaBtnBg = isLightInk ? "#FAF8F4" : "#111215";
  const ctaBtnText = isLightInk ? "#111215" : "#FAF8F4";

  return (
    <footer className="relative w-full bg-studio-dots overflow-hidden transition-colors duration-300">
      {/* Top Graphic Design Silhouette synced with Theme Mode + Atmosphere Colour Toggle */}
      <div className="relative w-full pointer-events-none select-none -mb-px">
        <svg
          viewBox="0 0 1440 280"
          className="w-full h-auto min-h-[150px] block"
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
        >
          {/* Smooth Bezier Curve Wave Base Rising into Footer */}
          <path
            d="M -20 282 L -20 210 C 120 145, 280 238, 460 198 C 520 185, 560 198, 590 205 L 850 205 C 885 196, 935 182, 1005 198 C 1175 236, 1320 140, 1460 202 L 1460 282 Z"
            fill={footerBg}
          />

          {/* LEFT SIDE GRAPHIC DESIGN ARTWORK: Pantone Fan + Bezier Anchor Curve */}
          <g>
            <g transform="translate(155, 165) rotate(-26)">
              <rect
                x="-22"
                y="-86"
                width="44"
                height="96"
                rx="8"
                fill={cutoutFill}
                stroke={footerBg}
                strokeWidth="5"
              />
              <rect x="-14" y="-76" width="28" height="36" rx="4" fill={secondaryTint} />
            </g>
            <g transform="translate(185, 170) rotate(-10)">
              <rect
                x="-22"
                y="-94"
                width="44"
                height="104"
                rx="8"
                fill={cutoutFill}
                stroke={footerBg}
                strokeWidth="5"
              />
              <rect x="-14" y="-84" width="28" height="40" rx="4" fill={sparkleColor} />
            </g>
            <g transform="translate(215, 178) rotate(8)">
              <rect
                x="-22"
                y="-88"
                width="44"
                height="98"
                rx="8"
                fill={cutoutFill}
                stroke={footerBg}
                strokeWidth="5"
              />
              <rect x="-14" y="-78" width="28" height="36" rx="4" fill={footerBg} />
            </g>

            {/* Sweeping Vector Bezier Path with Tangent Handles */}
            <path
              d="M 275 186 C 325 96, 415 86, 480 165"
              fill="none"
              stroke={footerBg}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <line
              x1="315"
              y1="104"
              x2="435"
              y2="104"
              stroke={sparkleColor}
              strokeWidth="3"
              strokeDasharray="6 5"
            />
            <circle cx="315" cy="104" r="7" fill={sparkleColor} stroke="#111215" strokeWidth="2.5" />
            <circle cx="435" cy="104" r="7" fill={sparkleColor} stroke="#111215" strokeWidth="2.5" />
            <rect
              x="368"
              y="97"
              width="14"
              height="14"
              fill={cutoutFill}
              stroke={footerBg}
              strokeWidth="4"
            />
            <rect
              x="269"
              y="180"
              width="12"
              height="12"
              fill={sparkleColor}
              stroke="#111215"
              strokeWidth="2.5"
            />
            <rect
              x="474"
              y="159"
              width="12"
              height="12"
              fill={sparkleColor}
              stroke="#111215"
              strokeWidth="2.5"
            />
          </g>

          {/* RIGHT SIDE GRAPHIC DESIGN ARTWORK: Giant Pen Tool Nib + Motion Keyframe Curve */}
          <g>
            <path
              d="M 940 168 Q 1030 78, 1125 178"
              fill="none"
              stroke={keyframeStroke}
              strokeWidth="4.5"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
            <polygon
              points="940,156 952,168 940,180 928,168"
              fill={footerBg}
              stroke={cutoutFill}
              strokeWidth="3"
            />
            <polygon
              points="1032,112 1044,124 1032,136 1020,124"
              fill={sparkleColor}
              stroke="#111215"
              strokeWidth="2.5"
            />

            {/* Giant Graphic Pen Tool Nib Tilted */}
            <g transform="translate(1225, 138) rotate(24)">
              <rect
                x="-28"
                y="34"
                width="56"
                height="24"
                rx="6"
                fill="#111215"
                stroke={footerBg}
                strokeWidth="5"
              />
              <path
                d="M 0 -58 L 36 8 L 22 34 L -22 34 L -36 8 Z"
                fill={cutoutFill}
                stroke={footerBg}
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              <line x1="0" y1="-56" x2="0" y2="-4" stroke={footerBg} strokeWidth="4" />
              <circle cx="0" cy="-2" r="8" fill={sparkleColor} stroke={footerBg} strokeWidth="3.5" />
            </g>

            {/* 4-Point Sparkle Accent */}
            <path
              d="M 1335 78 L 1341 96 L 1359 102 L 1341 108 L 1335 126 L 1329 108 L 1311 102 L 1329 96 Z"
              fill={sparkleColor}
              stroke="#111215"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>

          {/* CENTER PEEKING GRAPHIC DESIGNER MASCOT */}
          <g>
            <path
              d="M 605 215 C 598 148, 636 88, 720 88 C 804 88, 842 148, 835 215 Z"
              fill={cutoutFill}
              stroke={mascotStroke}
              strokeWidth="7.5"
              strokeLinejoin="round"
            />
            <path
              d="M 664 96 C 674 64, 706 62, 718 88 C 734 54, 772 64, 774 96"
              fill={cutoutFill}
              stroke={mascotStroke}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Designer Square-Round Glasses */}
            <rect
              x="644"
              y="132"
              width="58"
              height="38"
              rx="12"
              fill="none"
              stroke={glassesStroke}
              strokeWidth="5"
            />
            <rect
              x="738"
              y="132"
              width="58"
              height="38"
              rx="12"
              fill="none"
              stroke={glassesStroke}
              strokeWidth="5"
            />
            <line x1="702" y1="149" x2="738" y2="149" stroke={glassesStroke} strokeWidth="5" />

            {/* Happy Squinting Eyes */}
            <path
              d="M 659 154 Q 673 141, 687 154"
              fill="none"
              stroke={mascotStroke}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M 753 154 Q 767 141, 781 154"
              fill="none"
              stroke={mascotStroke}
              strokeWidth="5.5"
              strokeLinecap="round"
            />

            {/* Joyful Smile */}
            <path
              d="M 692 184 L 748 184 C 746 204, 734 214, 720 214 C 706 214, 694 204, 692 184 Z"
              fill={mascotStroke}
            />

            {/* Gripping Hands */}
            <rect
              x="568"
              y="194"
              width="44"
              height="32"
              rx="9"
              transform="rotate(-10 590 210)"
              fill="#111215"
              stroke={footerBg}
              strokeWidth="5"
            />
            <rect
              x="828"
              y="194"
              width="44"
              height="32"
              rx="9"
              transform="rotate(10 850 210)"
              fill="#111215"
              stroke={footerBg}
              strokeWidth="5"
            />

            {/* Animated Creative Spark */}
            <motion.g
              animate={{ y: [0, -5, 0], rotate: [8, 14, 8] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "838px 56px" }}
            >
              <path
                d="M 838 22 L 844 46 L 868 52 L 844 58 L 838 82 L 832 58 L 808 52 L 832 46 Z"
                fill={sparkleColor}
                stroke={mascotStroke}
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
            </motion.g>
          </g>
        </svg>
      </div>

      {/* Footer Body Matching Active Atmosphere Colour Toggle */}
      <div
        className="w-full pb-24 transition-colors duration-300"
        style={{ backgroundColor: footerBg, color: footerInk }}
      >
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* Left Column: Navigation */}
            <div className="md:col-span-4">
              <div className="font-display text-sm sm:text-base font-extrabold tracking-tight mb-3">
                Navigation
              </div>
              <ul className="space-y-1.5 text-sm font-medium">
                {(
                  [
                    { label: "Home", path: "/" as const },
                    { label: "About", path: "/about" as const },
                    { label: "Works", path: "/projects" as const },
                    { label: "Playground", path: "/playground" as const },
                  ] as const
                ).map((item) => (
                  <li key={item.path}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.path)}
                      className={`cursor-pointer transition-all hover:translate-x-1 ${
                        activePath === item.path
                          ? "font-bold underline decoration-2 underline-offset-4"
                          : "hover:opacity-100"
                      }`}
                      style={{
                        color: activePath === item.path ? footerInk : footerInkMuted,
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={onOpenShowreel}
                    className="cursor-pointer transition-all hover:translate-x-1"
                    style={{ color: footerInkMuted }}
                  >
                    Showreel
                  </button>
                </li>
              </ul>
            </div>

            {/* Center Column: Say Hi! + Pill CTA */}
            <div className="md:col-span-4 flex flex-col items-start md:items-center text-left md:text-center">
              <div className="font-display text-base sm:text-lg font-extrabold tracking-tight">
                Say Hi!
              </div>
              <p className="text-sm font-medium mt-1.5" style={{ color: footerInkMuted }}>
                Interested in working together?
              </p>
              <button
                type="button"
                onClick={onCollaborate}
                className="mt-4 inline-flex items-center justify-center rounded-full border-2 border-[#111215] font-display text-sm font-bold px-7 py-2.5 shadow-[3px_3px_0_rgba(17,18,21,0.28)] transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: ctaBtnBg,
                  color: ctaBtnText,
                }}
              >
                Let&apos;s Chat!
              </button>
            </div>

            {/* Right Column: Action Circles + Copyright + Studio Badge */}
            <div className="md:col-span-4 flex flex-col items-start md:items-end gap-3">
              <div className="flex items-center gap-2.5">
                <ThemeSwitch themeMode={themeMode} onToggle={onToggleTheme} size="sm" />

                <button
                  type="button"
                  data-sound-custom="true"
                  onClick={onToggleSound}
                  aria-label={soundOn ? "Mute sound" : "Enable sound"}
                  title={soundOn ? "Sound On" : "Sound Muted"}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                  style={{ backgroundColor: actionCircleBg, color: actionCircleIcon }}
                >
                  {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={onOpenShowreel}
                  aria-label="Watch studio showreel"
                  title="Watch Showreel"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                  style={{ backgroundColor: actionCircleBg, color: actionCircleIcon }}
                >
                  <Film className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Back to top"
                  title="Back to top"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                  style={{ backgroundColor: actionCircleBg, color: actionCircleIcon }}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>

              <div className="font-display text-xs sm:text-sm font-extrabold">
                © 2026 Spikey Studio
              </div>

              <div
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-[0.1em]"
                style={{ borderColor: footerBorderSubtle }}
              >
                <span aria-hidden="true">✳</span>
                <span>DESIGN IN MOTION · CHENNAI</span>
              </div>
            </div>
          </div>

          {/* Giant Full-Width Display Wordmark */}
          <div className="mt-10 sm:mt-12 pt-4 select-none">
            <div className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.84] text-center whitespace-nowrap text-[clamp(2.5rem,9.6vw,7.8rem)]">
              SPIKEY STUDIO
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
