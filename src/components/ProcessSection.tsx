import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";
import { ABOUT_SERVICES } from "../data/portfolioData";
import { playClick, playHover } from "../utils/sound";

interface ProcessSectionProps {
  onCollaborate: (service?: string) => void;
}

const ZIGZAG_STYLES = [
  {
    cardBg: "var(--accent-soft)",
    badgeBg: "var(--accent-primary)",
    badgeInk: "var(--accent-on-primary)",
    art: "identity" as const,
    service: "Brand Identity",
  },
  {
    cardBg: "var(--accent-highlight)",
    badgeBg: "#111215",
    badgeInk: "var(--accent-highlight)",
    art: "collateral" as const,
    service: "Catalog Design",
  },
  {
    cardBg: "#A9E6FF",
    badgeBg: "#111215",
    badgeInk: "#A9E6FF",
    art: "motion" as const,
    service: "2D Animation",
  },
  {
    cardBg: "var(--accent-secondary)",
    badgeBg: "var(--accent-highlight)",
    badgeInk: "#111215",
    art: "packaging" as const,
    service: "Packaging Design",
  },
];

const WORKFLOW_PHASES = [
  {
    num: "01",
    tag: "DISCOVER",
    title: "Discover first",
    subtitle: "Audience, visual tone & creative direction",
    desc: "We align on goals, dissect competitors, and lock down a clear moodboard and creative brief before drawing a single curve.",
    deliverables: "Moodboards · Brand audit · Creative brief",
    actionLabel: "Align brief",
  },
  {
    num: "02",
    tag: "DESIGN",
    title: "Craft with intent",
    subtitle: "Logos, packaging dielines & print systems",
    desc: "Concepts evolve into precision vector marks, custom typography, packaging layouts, and editorial grids balanced down to the pixel.",
    deliverables: "Vector marks · Packaging dielines · Layout grids",
    actionLabel: "Toggle guides",
  },
  {
    num: "03",
    tag: "MOTION",
    title: "Animate & edit",
    subtitle: "2D animation, rhythm & color grading",
    desc: "Static designs come alive with kinetic typography, frame-accurate video cuts, sound timing, and calibrated studio grading.",
    deliverables: "2D animation · Social reels · Sound sync",
    actionLabel: "Preview cut",
  },
  {
    num: "04",
    tag: "DELIVER",
    title: "Ready to launch",
    subtitle: "Organized vector masters & 4K exports",
    desc: "Everything ships in cleanly structured folders—print-ready PDFs, scalable SVGs, editable brand kits, and crisp 4K video masters.",
    deliverables: "Vector masters · Print specs · 4K exports",
    actionLabel: "Export masters",
  },
] as const;

const RIBBON_UNIT =
  "LOGO DESIGN ✦ BRAND IDENTITY ✦ BUSINESS CARDS ✦ BROCHURES & CATALOGS ✦ VIDEO EDITING ✦ 2D ANIMATION ✦ ILLUSTRATION ✦ PACKAGING & PRODUCT ✦ SOCIAL CONTENT ✦ ";
const RIBBON_TIMELINE_TEXT = `${RIBBON_UNIT}${RIBBON_UNIT}${RIBBON_UNIT}`;

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onCollaborate }) => {
  const prefersReduced = useReducedMotion();
  const [workflowIdx, setWorkflowIdx] = useState(0);
  const [notesGrouped, setNotesGrouped] = useState(false);
  const [guidesVisible, setGuidesVisible] = useState(true);
  const [motionPlaying, setMotionPlaying] = useState(false);
  const [buildShipped, setBuildShipped] = useState(false);
  const [zigzagBox, setZigzagBox] = useState({ w: 1044, h: 960 });
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [ribbonHovered, setRibbonHovered] = useState(false);

  const zigzagRef = useRef<HTMLDivElement>(null);
  const ribbonTextPathRef = useRef<SVGTextPathElement>(null);
  const ribbonOffsetRef = useRef(-4);

  useEffect(() => {
    const el = zigzagRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) setZigzagBox({ w, h });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 300, damping: 45 });

  // Continuous 60fps flowing ribbon text accelerated by scroll velocity
  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const vel = smoothVelocity.get();
    const boost = Math.min(2.8, Math.abs(vel) / 420);
    const dir = vel < -30 ? -1 : 1;

    ribbonOffsetRef.current -= dir * (0.0045 + boost * 0.012) * (delta / 16.67);
    if (ribbonOffsetRef.current <= -33.33) ribbonOffsetRef.current += 33.33;
    if (ribbonOffsetRef.current > 0) ribbonOffsetRef.current -= 33.33;

    if (ribbonTextPathRef.current) {
      ribbonTextPathRef.current.setAttribute(
        "startOffset",
        `${ribbonOffsetRef.current.toFixed(2)}%`
      );
    }
  });

  const handleRunCut = () => {
    if (motionPlaying) return;
    playClick();
    setMotionPlaying(true);
    window.setTimeout(() => {
      setMotionPlaying(false);
    }, 900);
  };

  const activePhase = WORKFLOW_PHASES[workflowIdx] ?? WORKFLOW_PHASES[0];

  // Smooth S-wave passing through center milestones (y1..y4) while sweeping wide across open gaps between rows
  const w = zigzagBox.w;
  const h = zigzagBox.h;
  const xMin = w * 0.17;
  const xMax = w * 0.83;
  const ey0 = -h * 0.032;
  const ey1 = h * 0.233;
  const ey2 = h * 0.5;
  const ey3 = h * 0.767;
  const ey4 = h * 1.032;
  const dy = h * 0.132;

  const ribbonLineD = [
    `M ${xMin.toFixed(1)} ${ey0.toFixed(1)}`,
    `C ${xMin.toFixed(1)} ${(ey0 + dy).toFixed(1)}, ${xMax.toFixed(1)} ${(ey1 - dy).toFixed(1)}, ${xMax.toFixed(1)} ${ey1.toFixed(1)}`,
    `C ${xMax.toFixed(1)} ${(ey1 + dy).toFixed(1)}, ${xMin.toFixed(1)} ${(ey2 - dy).toFixed(1)}, ${xMin.toFixed(1)} ${ey2.toFixed(1)}`,
    `C ${xMin.toFixed(1)} ${(ey2 + dy).toFixed(1)}, ${xMax.toFixed(1)} ${(ey3 - dy).toFixed(1)}, ${xMax.toFixed(1)} ${ey3.toFixed(1)}`,
    `C ${xMax.toFixed(1)} ${(ey3 + dy).toFixed(1)}, ${xMin.toFixed(1)} ${(ey4 - dy).toFixed(1)}, ${xMin.toFixed(1)} ${ey4.toFixed(1)}`,
  ].join(" ");

  return (
    <>
      {/* Expertise Section — Editorial Header + Flowing Kinetic Studio Ribbon & Graphic Specimens */}
      <section
        className="w-full bg-studio-dots py-16 lg:py-24 overflow-x-clip"
        aria-label="Expertise"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[600px] mx-auto text-center mb-16 lg:mb-20"
          >
            <div className="font-mono-ui text-[10px] uppercase tracking-[0.18em] text-[#5A5D66] dark:text-[#A4A8B4] flex items-center justify-center gap-2">
              <span style={{ color: "var(--accent-primary)" }} aria-hidden="true">
                ✳
              </span>
              <span>EXPERTISE &amp; SERVICES</span>
            </div>

            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[58px] tracking-[-0.04em] leading-[1.0] text-[#111215] dark:text-[#FAF8F4] mt-3">
              Ideas into
              <br />
              <motion.span
                initial={{ scale: 0.92, rotate: -1.5 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 250, damping: 18, delay: 0.12 }}
                className="relative inline-block rounded-2xl border-2 border-[#111215] dark:border-white/25 text-[#111215] px-4 py-1 mt-1.5 shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-primary)] transition-colors duration-300"
                style={{ backgroundColor: "var(--accent-highlight)" }}
              >
                experiences.
              </motion.span>
            </h2>

            <p className="mt-4 text-xs sm:text-[15px] text-[#5A5D66] dark:text-[#A4A8B4] leading-relaxed max-w-[46ch] mx-auto">
              From identity systems and packaging to brochures, video editing, and 2D animation—click
              any milestone or artboard to explore.
            </p>
          </motion.div>

          {/* Connected 01–04 Zigzag Cards with Flowing Multi-Layer Studio Ribbon */}
          <div ref={zigzagRef} className="relative space-y-12 lg:space-y-20">
            {/* Desktop Flowing Studio Ribbon S-Wave Matched to Atmosphere Palette */}
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${w} ${h}`}
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0 overflow-visible"
            >
              <defs>
                <path id="zigzag-ribbon-path" d={ribbonLineD} />
                <filter id="zigzag-ribbon-glow" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                </filter>
              </defs>

              {/* Soft Atmosphere Halo behind Ribbon */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke={ribbonHovered ? "var(--accent-primary)" : "var(--accent-highlight)"}
                strokeOpacity="0.26"
                strokeWidth="46"
                strokeLinecap="round"
                filter="url(#zigzag-ribbon-glow)"
                className="transition-colors duration-300"
              />

              {/* Crisp Offset Neo-Brutalist Studio Shadow */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke="#111215"
                strokeOpacity="0.32"
                strokeWidth="36"
                strokeLinecap="round"
                transform="translate(4, 6)"
              />

              {/* Dark Ink Outer Trim */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke="#111215"
                strokeWidth="36"
                strokeLinecap="round"
              />

              {/* Tactile Atmosphere Ribbon Track */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke={ribbonHovered ? "var(--accent-primary)" : "var(--accent-highlight)"}
                strokeWidth="30"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />

              {/* Subtle Dashed Edge Stitching inside Ribbon */}
              <path
                d={ribbonLineD}
                fill="none"
                stroke={ribbonHovered ? "var(--accent-on-primary)" : "#111215"}
                strokeOpacity="0.18"
                strokeWidth="22"
                strokeDasharray="2 10"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />

              {/* Continuous + Scroll-Accelerated Studio Typography along the Ribbon */}
              <text
                fill={ribbonHovered ? "var(--accent-on-primary)" : "#111215"}
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="800"
                fontSize="11.5"
                letterSpacing="0.13em"
                dominantBaseline="central"
                className="transition-colors duration-300"
              >
                <textPath ref={ribbonTextPathRef} href="#zigzag-ribbon-path" startOffset="-4%">
                  {RIBBON_TIMELINE_TEXT}
                </textPath>
              </text>
            </svg>

            {ABOUT_SERVICES.map((srv, idx) => {
              const style = ZIGZAG_STYLES[idx % ZIGZAG_STYLES.length];
              const cardFirst = idx % 2 === 0;
              const isDarkCard = style.art === "packaging";
              const isStageActive = activeStageIdx === idx;

              const artCardBackground =
                style.art === "identity"
                  ? "linear-gradient(145deg, #FFFDF7 0%, var(--accent-soft) 100%)"
                  : style.art === "packaging"
                    ? "#161923"
                    : style.cardBg;

              const artCard = (
                <motion.button
                  type="button"
                  onMouseEnter={() => {
                    playHover();
                    setRibbonHovered(true);
                    setActiveStageIdx(idx);
                  }}
                  onMouseLeave={() => setRibbonHovered(false)}
                  onClick={() => {
                    playClick();
                    setActiveStageIdx(idx);
                    onCollaborate(style.service);
                  }}
                  initial={{ opacity: 0, x: cardFirst ? -28 : 28, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, rotate: cardFirst ? -0.6 : 0.6 }}
                  className={`group w-full text-left relative overflow-hidden rounded-3xl border-2 border-[#111215] dark:border-white/25 p-5 sm:p-6 min-h-[224px] flex flex-col justify-between gap-4 cursor-pointer transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111215] ${
                    isStageActive
                      ? "shadow-[8px_8px_0_#111215] dark:shadow-[8px_8px_0_var(--accent-primary)]"
                      : "shadow-[5px_5px_0_#111215] dark:shadow-[5px_5px_0_rgba(255,255,255,0.16)]"
                  }`}
                  style={{ background: artCardBackground }}
                >
                  {/* Subtle Ambient Secondary Wash on Dark Packaging Card */}
                  {isDarkCard && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-8 w-40 h-40 rounded-full opacity-25 blur-2xl"
                      style={{ backgroundColor: "var(--accent-secondary)" }}
                    />
                  )}

                  {/* Top Artboard Bar */}
                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span
                      className="rounded-md px-2.5 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-wider border border-[#111215]/15"
                      style={{ backgroundColor: style.badgeBg, color: style.badgeInk }}
                    >
                      {srv.tag}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-ui text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity ${
                          isDarkCard ? "text-[#FAF8F4]/80" : "text-[#111215]/75"
                        }`}
                      >
                        Brief ↗
                      </span>
                      <span
                        className={`font-mono-ui text-[11px] font-bold tabular-nums ${
                          isDarkCard ? "text-[#FFFDF7]" : "text-[#111215]"
                        }`}
                      >
                        {srv.num}
                      </span>
                    </div>
                  </div>

                  {/* Card 01 — Identity Construction Grid + Type & Palette Specimen */}
                  {style.art === "identity" && (
                    <div className="relative z-10 grid grid-cols-12 gap-3 items-stretch">
                      <div className="col-span-5 rounded-2xl bg-[#FFFDF7] border-2 border-[#111215] p-3 flex flex-col items-center justify-center relative">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 80 64"
                          className="w-full max-w-[78px] h-14 text-[#111215]"
                        >
                          <line
                            x1="8"
                            y1="32"
                            x2="72"
                            y2="32"
                            stroke="currentColor"
                            strokeOpacity="0.16"
                            strokeDasharray="2 2"
                          />
                          <line
                            x1="40"
                            y1="6"
                            x2="40"
                            y2="58"
                            stroke="currentColor"
                            strokeOpacity="0.16"
                            strokeDasharray="2 2"
                          />
                          <circle
                            cx="40"
                            cy="32"
                            r="22"
                            fill="none"
                            stroke="currentColor"
                            strokeOpacity="0.22"
                            strokeWidth="1"
                          />
                          <circle
                            cx="40"
                            cy="32"
                            r="14"
                            fill="var(--accent-highlight)"
                            stroke="#111215"
                            strokeWidth="1.75"
                          />
                          <text
                            x="40"
                            y="37"
                            textAnchor="middle"
                            fontSize="16"
                            fontWeight="800"
                            fill="#111215"
                            fontFamily="'Bricolage Grotesque', sans-serif"
                          >
                            S
                          </text>
                        </svg>
                        <span className="font-mono-ui text-[8.5px] uppercase tracking-widest text-[#5A5D66] mt-1">
                          GRID · 1:1.618
                        </span>
                      </div>

                      <div className="col-span-7 flex flex-col justify-between gap-2">
                        <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#111215] px-3 py-2 flex items-center justify-between">
                          <div>
                            <div className="font-display font-extrabold text-xl leading-none text-[#111215]">
                              Aa
                            </div>
                            <div className="font-mono-ui text-[8.5px] uppercase tracking-wider text-[#5A5D66] mt-0.5">
                              TYPE SYSTEM
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-4 h-4 rounded-full border border-[#111215]"
                              style={{ backgroundColor: "var(--accent-primary)" }}
                            />
                            <span
                              className="w-4 h-4 rounded-full border border-[#111215]"
                              style={{ backgroundColor: "var(--accent-highlight)" }}
                            />
                            <span
                              className="w-4 h-4 rounded-full border border-[#111215]"
                              style={{ backgroundColor: "#111215" }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 rounded-xl bg-[#111215] text-[#FAF8F4] px-3 py-2 font-mono-ui text-[9.5px] font-semibold">
                          <span>LOGO &amp; BRAND KIT</span>
                          <span style={{ color: "var(--accent-highlight)" }}>SVG · PDF</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card 02 — Tri-Fold Brochure & Catalog Print Spread */}
                  {style.art === "collateral" && (
                    <div className="relative z-10 rounded-2xl bg-[#FFFDF7] border-2 border-[#111215] p-3 grid grid-cols-3 gap-2 shadow-[3px_3px_0_#111215]">
                      <div className="rounded-lg border border-[#111215]/25 p-2 flex flex-col justify-between min-h-[78px] bg-[#FAF8F4]">
                        <div
                          className="w-full h-7 rounded border border-[#111215]"
                          style={{ backgroundColor: "var(--accent-primary)" }}
                        />
                        <div className="space-y-1 mt-1.5">
                          <div className="h-1.5 w-4/5 rounded-full bg-[#111215]" />
                          <div className="h-1 w-3/5 rounded-full bg-[#111215]/35" />
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#111215]/25 p-2 flex flex-col justify-between min-h-[78px] bg-white">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-ui text-[8px] font-bold text-[#111215]">
                            02 / PRINT
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[#111215]" />
                        </div>
                        <div className="space-y-1">
                          <div className="h-1 w-full rounded-full bg-[#111215]/30" />
                          <div className="h-1 w-5/6 rounded-full bg-[#111215]/30" />
                          <div className="h-1 w-4/6 rounded-full bg-[#111215]/30" />
                        </div>
                        <div className="h-2.5 w-full rounded bg-[#111215]/10" />
                      </div>

                      <div className="rounded-lg border border-[#111215] p-2 flex flex-col justify-between min-h-[78px] bg-[#111215] text-[#FAF8F4]">
                        <span
                          className="font-mono-ui text-[8px] font-bold uppercase"
                          style={{ color: "var(--accent-highlight)" }}
                        >
                          CMYK
                        </span>
                        <div className="font-display font-bold text-[11px] leading-tight">
                          Catalog
                          <br />
                          Spread
                        </div>
                        <span className="font-mono-ui text-[8px] text-[#FAF8F4]/70">300 DPI</span>
                      </div>
                    </div>
                  )}

                  {/* Card 03 — Motion Timeline, Filmstrip & Waveform Console */}
                  {style.art === "motion" && (
                    <div className="relative z-10 rounded-2xl bg-[#111215] text-[#FAF8F4] border-2 border-[#111215] p-3.5 space-y-3 shadow-[3px_3px_0_rgba(17,18,21,0.28)]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-7 h-7 rounded-full border border-[#111215] flex items-center justify-center text-xs font-bold shrink-0"
                            style={{
                              backgroundColor: "var(--accent-highlight)",
                              color: "#111215",
                            }}
                          >
                            ▶
                          </span>
                          <div className="font-mono-ui text-[9.5px]">
                            <div className="font-bold text-[#FAF8F4]">COMP_REEL_04</div>
                            <div className="text-[#A4A8B4] text-[8.5px]">60 FPS · KEYFRAMES</div>
                          </div>
                        </div>

                        <div className="flex items-end gap-1 h-6" aria-hidden="true">
                          {[45, 85, 60, 100, 70, 90, 50].map((barH, barIdx) => (
                            <span
                              key={barIdx}
                              className="w-1 rounded-full transition-all duration-300"
                              style={{
                                height: `${barH}%`,
                                backgroundColor:
                                  barIdx % 2 === 0
                                    ? "var(--accent-primary)"
                                    : "var(--accent-highlight)",
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="relative h-2.5 rounded-full bg-white/12 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: isStageActive ? "82%" : "64%",
                              backgroundColor: "var(--accent-primary)",
                            }}
                          />
                        </div>
                        <div className="flex items-center justify-between font-mono-ui text-[8.5px] text-[#A4A8B4] tabular-nums">
                          <span>00:00</span>
                          <span style={{ color: "var(--accent-highlight)" }}>◆ EASE OUT EXPO</span>
                          <span>00:30</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card 04 — Isometric Packaging Dieline & CMYK Calibration */}
                  {style.art === "packaging" && (
                    <div className="relative z-10 grid grid-cols-12 gap-3 items-center">
                      <div className="col-span-5 rounded-2xl bg-[#FFFDF7] border-2 border-white/20 p-2.5 flex flex-col items-center justify-center">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 88 68"
                          className="w-full max-w-[82px] h-14 text-[#111215]"
                        >
                          <polygon
                            points="44,8 72,22 72,50 44,62 16,50 16,22"
                            fill="var(--accent-highlight)"
                            stroke="#111215"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                          <polyline
                            points="16,22 44,35 72,22"
                            fill="none"
                            stroke="#111215"
                            strokeWidth="1.75"
                          />
                          <line
                            x1="44"
                            y1="35"
                            x2="44"
                            y2="62"
                            stroke="#111215"
                            strokeWidth="1.75"
                            strokeDasharray="3 2"
                          />
                          <circle cx="58" cy="40" r="4" fill="var(--accent-primary)" />
                        </svg>
                        <span className="font-mono-ui text-[8px] font-bold uppercase tracking-wider text-[#111215] mt-0.5">
                          DIELINE · 3D
                        </span>
                      </div>

                      <div className="col-span-7 flex flex-col justify-between gap-2">
                        <div className="rounded-xl border border-white/15 bg-white/6 px-3 py-2">
                          <div className="font-mono-ui text-[9px] uppercase tracking-wider text-[#A4A8B4]">
                            PRINT SPEC
                          </div>
                          <div className="font-display font-bold text-sm text-[#FAF8F4] mt-0.5">
                            Die-Cut + Foil
                          </div>
                        </div>

                        <div className="flex items-center justify-between px-1">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-3 h-3 rounded-full bg-[#00AEEF]" />
                            <span className="w-3 h-3 rounded-full bg-[#EC008C]" />
                            <span className="w-3 h-3 rounded-full bg-[#FFF200]" />
                            <span className="w-3 h-3 rounded-full bg-[#FAF8F4]" />
                          </div>
                          <span
                            className="font-mono-ui text-[9px] font-bold tabular-nums"
                            style={{ color: "var(--accent-highlight)" }}
                          >
                            BLEED 3MM
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bottom Artboard Caption Strip */}
                  <div
                    className={`relative z-10 pt-2.5 border-t flex items-center justify-between font-mono-ui text-[9.5px] uppercase tracking-wider ${
                      isDarkCard
                        ? "border-white/12 text-[#FAF8F4]/75"
                        : "border-[#111215]/14 text-[#111215]/75"
                    }`}
                  >
                    <span>{style.service}</span>
                    <span className="font-bold">Select scope ↗</span>
                  </div>
                </motion.button>
              );

              const textBlock = (
                <motion.div
                  initial={{ opacity: 0, x: cardFirst ? 28 : -28, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => {
                    setRibbonHovered(true);
                    setActiveStageIdx(idx);
                  }}
                  onMouseLeave={() => setRibbonHovered(false)}
                  className={`p-5 sm:p-6 flex flex-col justify-center bg-[#FFFDF7]/92 dark:bg-[#171A23]/92 backdrop-blur-md rounded-2xl border-2 transition-all ${
                    isStageActive
                      ? "border-[#111215] dark:border-white/45 shadow-[5px_5px_0_var(--accent-highlight)]"
                      : "border-[#111215]/15 dark:border-white/15"
                  }`}
                >
                  <div
                    className="flex items-center gap-2 font-mono-ui text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    <span className="font-bold tabular-nums">{srv.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>{srv.tag}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] mt-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm font-medium text-[#111215]/80 dark:text-[#E2E4EB] mt-1">
                    {srv.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5A5D66] dark:text-[#A4A8B4] leading-relaxed mt-2">
                    {srv.desc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#111215]/12 dark:border-white/12 font-mono-ui text-[11px] text-[#5A5D66] dark:text-[#A4A8B4]">
                    {srv.points}
                  </div>
                </motion.div>
              );

              return (
                <div
                  key={srv.num}
                  className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-5">{cardFirst ? artCard : textBlock}</div>
                  <div className="hidden lg:flex lg:col-span-2 justify-center">
                    <motion.button
                      type="button"
                      data-sound-custom="true"
                      onMouseEnter={() => {
                        setRibbonHovered(true);
                        setActiveStageIdx(idx);
                      }}
                      onMouseLeave={() => setRibbonHovered(false)}
                      onClick={() => {
                        playClick();
                        setActiveStageIdx(idx);
                      }}
                      aria-label={`Focus stage ${srv.num}: ${srv.title}`}
                      aria-pressed={isStageActive}
                      initial={{ scale: 0.75, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      whileHover={{ scale: 1.15 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className={`w-11 h-11 rounded-full border-2 border-[#111215] dark:border-white/30 font-mono-ui text-xs font-bold flex items-center justify-center cursor-pointer transition-colors tabular-nums ${
                        isStageActive
                          ? "bg-[#111215] text-[var(--accent-highlight)] shadow-[3px_3px_0_var(--accent-primary)]"
                          : "bg-[#FFFDF7] dark:bg-[#1E222E] text-[#111215] dark:text-[#FAF8F4] shadow-[3px_3px_0_#111215] hover:bg-[var(--accent-highlight)] hover:text-[#111215]"
                      }`}
                    >
                      {srv.num}
                    </motion.button>
                  </div>
                  <div className="lg:col-span-5">{cardFirst ? textBlock : artCard}</div>
                </div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45 }}
            className="mt-16 lg:mt-20 flex justify-center"
          >
            <button
              type="button"
              onClick={() => onCollaborate()}
              className="inline-flex items-center gap-3 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[#1E2025] dark:hover:bg-[var(--accent-highlight)] text-[#FFFDF7] dark:text-[#111215] font-semibold text-sm pl-6 pr-2.5 py-2.5 shadow-[0_10px_24px_rgba(17,18,21,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Let&apos;s work together</span>
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "var(--accent-on-primary)",
                }}
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Design Process — Interactive Split Studio Deck & Live Vector Stage */}
      <section
        className="w-full bg-studio-dots py-16 lg:py-24 border-t border-[#111215]/8 dark:border-white/10 overflow-x-clip"
        aria-label="Design Process"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Top Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8"
          >
            <div className="lg:col-span-6">
              <div className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#5A5D66] dark:text-[#A4A8B4] flex items-center gap-2">
                <span style={{ color: "var(--accent-primary)" }} aria-hidden="true">
                  ✳
                </span>
                <span>DESIGN PROCESS</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-[#111215] dark:text-[#FAF8F4] tracking-[-0.04em] leading-[1.02] mt-3">
                Good work starts
                <br />
                <span
                  className="inline-block rounded-2xl border-2 border-[#111215] dark:border-white/25 text-[#111215] px-4 py-1 -rotate-[1.5deg] shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-highlight)] mt-1.5 transition-colors duration-300"
                  style={{ backgroundColor: "var(--accent-highlight)" }}
                >
                  with a plan.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pb-2">
              <p className="text-sm sm:text-[15px] text-[#5A5D66] dark:text-[#A4A8B4] leading-relaxed max-w-[40ch] lg:ml-auto">
                Click any phase on the left to inspect how concepts move from messy sticky briefs to
                production-ready vectors and 4K motion masters.
              </p>
            </div>
          </motion.div>

          {/* Clean Editorial Meta Hairline */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#111215]/12 dark:border-white/12 mb-10 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
            <span>DESIGN WORKFLOW · 01—04</span>
            <span className="text-[#111215] dark:text-[#FAF8F4] font-semibold">
              STAGE {activePhase.num} · {activePhase.tag}
            </span>
          </div>

          {/* Interactive 2-Column Studio Deck + Live Production Artboard */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column — Interactive 4-Step Editorial Rail */}
            <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-[#111215]/12 dark:divide-white/12 border-y border-[#111215]/12 dark:border-white/12">
              {WORKFLOW_PHASES.map((phase, idx) => {
                const isActive = idx === workflowIdx;
                return (
                  <button
                    key={phase.num}
                    type="button"
                    data-sound-custom="true"
                    onMouseEnter={() => playHover()}
                    onClick={() => {
                      playClick();
                      setWorkflowIdx(idx);
                    }}
                    aria-expanded={isActive}
                    className={`group w-full text-left py-4 sm:py-5 px-3 sm:px-4 transition-colors cursor-pointer relative ${
                      isActive
                        ? "bg-[#FFFDF7] dark:bg-[#161923]"
                        : "hover:bg-[#111215]/[0.03] dark:hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg border-[1.5px] font-mono-ui text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? "border-[#111215] text-[#111215]"
                              : "border-[#111215]/20 dark:border-white/20 text-[#5A5D66] dark:text-[#A4A8B4] group-hover:border-[#111215] dark:group-hover:border-white/45"
                          }`}
                          style={
                            isActive ? { backgroundColor: "var(--accent-highlight)" } : undefined
                          }
                        >
                          {phase.num}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-xl sm:text-[22px] text-[#111215] dark:text-[#FAF8F4] leading-tight">
                            {phase.title}
                          </h3>
                          <div className="font-mono-ui text-[10px] uppercase tracking-[0.11em] text-[#5A5D66] dark:text-[#A4A8B4] mt-0.5 truncate">
                            {phase.subtitle}
                          </div>
                        </div>
                      </div>

                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isActive
                            ? "translate-x-0 text-[#111215] dark:text-[var(--accent-highlight)]"
                            : "-translate-x-1 opacity-40 group-hover:opacity-90 group-hover:translate-x-0 text-[#111215] dark:text-[#FAF8F4]"
                        }`}
                      />
                    </div>

                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="pl-[46px] pr-2 pt-3"
                      >
                        <p className="text-xs sm:text-[13px] text-[#5A5D66] dark:text-[#B4B9C6] leading-relaxed">
                          {phase.desc}
                        </p>
                        <div
                          className="mt-2.5 font-mono-ui text-[10px] font-semibold tracking-[0.06em] dark:!text-[var(--accent-highlight)]"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          {phase.deliverables}
                        </div>
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Column — Live Interactive Production Artboard Stage */}
            <div className="lg:col-span-7 flex">
              <div className="w-full rounded-[28px] border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#161923] bg-artboard-grid shadow-[8px_8px_0_#111215] dark:shadow-[8px_8px_0_var(--accent-primary)] flex flex-col justify-between overflow-hidden min-h-[390px] sm:min-h-[420px]">
                {/* Top Artboard Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#111215]/12 dark:border-white/12 bg-white/80 dark:bg-[#1B1E2A]/85 backdrop-blur-sm">
                  <div className="flex items-center gap-2.5 font-mono-ui text-[10.5px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
                    <span className="font-bold text-[#111215] dark:text-[#FAF8F4]">
                      {activePhase.num} / {activePhase.tag}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>INTERACTIVE CANVAS</span>
                  </div>

                  <button
                    type="button"
                    data-sound-custom="true"
                    onClick={() => {
                      if (workflowIdx === 0) {
                        playClick();
                        setNotesGrouped((v) => !v);
                      } else if (workflowIdx === 1) {
                        playClick();
                        setGuidesVisible((v) => !v);
                      } else if (workflowIdx === 2) {
                        handleRunCut();
                      } else {
                        playClick();
                        setBuildShipped((v) => !v);
                      }
                    }}
                    className="rounded-xl border-[1.5px] border-[#111215] dark:border-white/25 px-3.5 py-1.5 font-mono-ui text-[10.5px] font-bold uppercase tracking-[0.08em] transition-transform hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      backgroundColor: "var(--accent-highlight)",
                      color: "#111215",
                    }}
                  >
                    {workflowIdx === 0
                      ? notesGrouped
                        ? "Scatter Notes"
                        : "Align Brief ↗"
                      : workflowIdx === 1
                        ? guidesVisible
                          ? "Hide Grid Guides"
                          : "Show Vector Guides"
                        : workflowIdx === 2
                          ? motionPlaying
                            ? "Playing Cut..."
                            : "Preview Cut ▶"
                          : buildShipped
                            ? "Reset Pack"
                            : "Export Masters ↗"}
                  </button>
                </div>

                {/* Stage Viewport */}
                <div className="relative flex-1 flex items-center justify-center p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    {workflowIdx === 0 && (
                      <motion.div
                        key="stage-discover"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => {
                          playClick();
                          setNotesGrouped((v) => !v);
                        }}
                        className="w-full max-w-[440px] cursor-pointer select-none"
                      >
                        <div className="grid grid-cols-3 gap-3 sm:gap-4 items-center">
                          <motion.div
                            animate={
                              notesGrouped
                                ? { rotate: 0, y: 0 }
                                : { rotate: -7, y: 10 }
                            }
                            transition={{ type: "spring", stiffness: 260, damping: 18 }}
                            className="rounded-2xl border-2 border-[#111215] bg-white p-4 shadow-[4px_4px_0_#111215] h-36 flex flex-col justify-between"
                          >
                            <span className="font-mono-ui text-[9px] font-bold text-[#5A5D66]">
                              AUDIENCE
                            </span>
                            <div className="space-y-1.5">
                              <div className="h-1.5 w-full rounded-full bg-[#111215]" />
                              <div className="h-1.5 w-4/5 rounded-full bg-[#111215]/70" />
                              <div className="h-1.5 w-3/5 rounded-full bg-[#111215]/40" />
                            </div>
                            <span
                              className="w-4 h-4 rounded-full border border-[#111215]"
                              style={{ backgroundColor: "var(--accent-primary)" }}
                            />
                          </motion.div>

                          <motion.div
                            animate={
                              notesGrouped
                                ? { rotate: 0, y: 0 }
                                : { rotate: 4, y: -12 }
                            }
                            transition={{ type: "spring", stiffness: 260, damping: 18 }}
                            className="rounded-2xl border-2 border-[#111215] p-4 shadow-[4px_4px_0_#111215] h-40 flex flex-col justify-between text-[#111215]"
                            style={{ backgroundColor: "var(--accent-highlight)" }}
                          >
                            <span className="font-mono-ui text-[9px] font-bold">
                              TONE &amp; MOOD
                            </span>
                            <div className="font-display text-2xl leading-none">
                              Bold + Human
                            </div>
                            <span className="font-mono-ui text-[10px] font-bold">
                              {notesGrouped ? "✓ ALIGNED" : "TAP TO ALIGN"}
                            </span>
                          </motion.div>

                          <motion.div
                            animate={
                              notesGrouped
                                ? { rotate: 0, y: 0 }
                                : { rotate: -5, y: 8 }
                            }
                            transition={{ type: "spring", stiffness: 260, damping: 18 }}
                            className="rounded-2xl border-2 border-[#111215] bg-[#A9E6FF] text-[#111215] p-4 shadow-[4px_4px_0_#111215] h-36 flex flex-col justify-between"
                          >
                            <span className="font-mono-ui text-[9px] font-bold">
                              GOALS
                            </span>
                            <div className="space-y-1.5">
                              <div className="h-2 w-full rounded bg-[#111215]" />
                              <div className="h-2 w-2/3 rounded bg-[#111215]/60" />
                            </div>
                            <span className="font-mono-ui text-[10px] font-bold">
                              01 / LOCKED
                            </span>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}

                    {workflowIdx === 1 && (
                      <motion.div
                        key="stage-design"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => {
                          playClick();
                          setGuidesVisible((v) => !v);
                        }}
                        className="relative w-full max-w-[380px] h-[230px] rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-white dark:bg-[#111215] shadow-[6px_6px_0_var(--accent-highlight)] flex items-center justify-center cursor-pointer select-none overflow-hidden"
                      >
                        <svg viewBox="0 0 320 200" className="w-full h-full">
                          {guidesVisible && (
                            <g stroke="currentColor" className="text-[#111215]/20 dark:text-white/20">
                              <line x1="0" y1="100" x2="320" y2="100" strokeDasharray="4 4" />
                              <line x1="160" y1="0" x2="160" y2="200" strokeDasharray="4 4" />
                              <circle cx="160" cy="100" r="68" fill="none" strokeDasharray="3 3" />
                              <rect x="92" y="32" width="136" height="136" fill="none" />
                            </g>
                          )}

                          {/* Graphic Vector Brand Monogram Construction */}
                          <path
                            d="M 122 62 H 198 C 212 62 212 100 184 100 H 136 C 108 100 108 138 122 138 H 198"
                            fill="none"
                            stroke="var(--accent-primary)"
                            strokeWidth="18"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />

                          {guidesVisible && (
                            <g>
                              <line x1="122" y1="62" x2="152" y2="40" stroke="var(--accent-primary)" strokeWidth="1.5" />
                              <circle cx="152" cy="40" r="3.5" fill="var(--accent-primary)" />
                              <rect x="118" y="58" width="8" height="8" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />
                              <rect x="194" y="134" width="8" height="8" fill="#FFFDF7" stroke="#111215" strokeWidth="1.5" />
                              <polygon
                                points="160,94 166,100 160,106 154,100"
                                fill="var(--accent-highlight)"
                                stroke="#111215"
                                strokeWidth="1.5"
                              />
                            </g>
                          )}
                        </svg>
                        <span className="absolute bottom-2.5 right-3 font-mono-ui text-[9.5px] uppercase tracking-[0.12em] text-[#5A5D66] dark:text-[#A4A8B4]">
                          {guidesVisible ? "BEZIER GUIDES: ON" : "CLEAN PREVIEW"}
                        </span>
                      </motion.div>
                    )}

                    {workflowIdx === 2 && (
                      <motion.div
                        key="stage-motion"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        onClick={handleRunCut}
                        className="w-full max-w-[420px] rounded-2xl border-2 border-[#111215] dark:border-white/25 bg-[#111215] text-[#FFFDF7] p-5 shadow-[6px_6px_0_var(--accent-primary)] cursor-pointer select-none"
                      >
                        <div className="flex items-center justify-between font-mono-ui text-[10px] text-white/60 mb-4">
                          <span>2D KEYFRAME TIMELINE · 24 FPS</span>
                          <span style={{ color: "var(--accent-highlight)" }}>
                            {motionPlaying ? "PLAYING" : "CLICK TO RUN"}
                          </span>
                        </div>

                        <div className="relative h-24 rounded-xl bg-white/[0.04] border border-white/10 flex items-center px-6 overflow-hidden">
                          <svg viewBox="0 0 360 80" className="w-full h-full overflow-visible">
                            <path
                              d="M 20 58 C 110 10, 220 70, 340 24"
                              fill="none"
                              stroke="rgba(255,255,255,0.22)"
                              strokeWidth="2"
                              strokeDasharray="5 5"
                            />
                            <polygon points="20,52 26,58 20,64 14,58" fill="var(--accent-highlight)" />
                            <polygon points="180,34 186,40 180,46 174,40" fill="var(--accent-primary)" />
                            <polygon points="340,18 346,24 340,30 334,24" fill="#A9E6FF" />
                          </svg>

                          <motion.div
                            animate={
                              motionPlaying
                                ? { x: [0, 145, 290], y: [14, -18, -14], scale: [1, 1.25, 1] }
                                : { x: 0, y: 14, scale: 1 }
                            }
                            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute left-6 w-8 h-8 rounded-lg border-2 border-[#111215] flex items-center justify-center font-mono-ui text-[10px] font-bold"
                            style={{
                              backgroundColor: "var(--accent-primary)",
                              color: "var(--accent-on-primary)",
                            }}
                          >
                            ▶
                          </motion.div>
                        </div>

                        <div className="mt-3 flex items-center justify-between font-mono-ui text-[10px] text-white/55 tabular-nums">
                          <span>00f · EASE IN</span>
                          <span>12f · PEAK</span>
                          <span>24f · 4K MASTER</span>
                        </div>
                      </motion.div>
                    )}

                    {workflowIdx === 3 && (
                      <motion.div
                        key="stage-deliver"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => {
                          playClick();
                          setBuildShipped((v) => !v);
                        }}
                        className="w-full max-w-[400px] cursor-pointer select-none"
                      >
                        <div className="space-y-2.5">
                          {[
                            { name: "Brand_Identity_Vectors.svg", meta: "OUTLINED · CMYK + RGB" },
                            { name: "Packaging_Print_Dielines.pdf", meta: "300 DPI · BLEED READY" },
                            { name: "Launch_Reel_Master_4K.mp4", meta: "60 FPS · COLOR GRADED" },
                          ].map((file, idx) => (
                            <motion.div
                              key={file.name}
                              animate={
                                buildShipped
                                  ? { x: 8, opacity: 1 }
                                  : { x: 0, opacity: 1 }
                              }
                              transition={{ delay: idx * 0.05, type: "spring", stiffness: 280 }}
                              className="rounded-xl border-2 border-[#111215] dark:border-white/20 bg-white dark:bg-[#1E222E] px-4 py-3 flex items-center justify-between gap-3 shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-highlight)]"
                            >
                              <div className="min-w-0">
                                <div className="font-mono-ui text-xs font-bold text-[#111215] dark:text-[#FAF8F4] truncate">
                                  {file.name}
                                </div>
                                <div className="font-mono-ui text-[9.5px] text-[#5A5D66] dark:text-[#A4A8B4] mt-0.5">
                                  {file.meta}
                                </div>
                              </div>
                              <span
                                className="w-7 h-7 rounded-lg border border-[#111215] font-mono-ui text-xs font-bold flex items-center justify-center shrink-0"
                                style={{
                                  backgroundColor: buildShipped
                                    ? "var(--accent-highlight)"
                                    : "var(--accent-primary)",
                                  color: buildShipped ? "#111215" : "var(--accent-on-primary)",
                                }}
                              >
                                {buildShipped ? "✓" : "↓"}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Artboard Action Strip */}
                <div className="px-5 py-3.5 border-t border-[#111215]/12 dark:border-white/12 bg-white/75 dark:bg-[#1B1E2A]/85 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {WORKFLOW_PHASES.map((phase, idx) => (
                      <button
                        key={phase.num}
                        type="button"
                        aria-label={`Jump to phase ${phase.num}`}
                        onClick={() => {
                          playClick();
                          setWorkflowIdx(idx);
                        }}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === workflowIdx
                            ? "w-7 bg-[var(--accent-primary)]"
                            : "w-2 bg-[#111215]/20 dark:bg-white/20 hover:bg-[#111215]/45"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onCollaborate()}
                    className="inline-flex items-center gap-1.5 font-mono-ui text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#111215] dark:text-[var(--accent-highlight)] hover:underline cursor-pointer"
                  >
                    <span>Start a brief with Spikey</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
