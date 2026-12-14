import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ORBIT_TOOLS } from "../data/portfolioData";
import { ToolTileIcon } from "./ToolLogos";
import { playClick, playHover } from "../utils/sound";
import { AtmosphereTheme, ATMOSPHERES } from "../utils/theme";

interface OrbitPortraitCardProps {
  atmosphere?: AtmosphereTheme;
  onGoAbout: () => void;
  onCollaborate: () => void;
}

const ORBIT_TILT_DEG = -16;
const ORBIT_TILT_RAD = (ORBIT_TILT_DEG * Math.PI) / 180;
const BASE_ANGULAR_SPEED = 0.58;
const SMOOTH_TAU = 0.22;
const GLIDE_TAU = 0.85;
const DRAG_THRESHOLD = 5;

export const OrbitPortraitCard: React.FC<OrbitPortraitCardProps> = ({
  atmosphere = ATMOSPHERES.solar,
  onGoAbout,
  onCollaborate,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const aboutWrapRef = useRef<HTMLDivElement>(null);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [stageWidth, setStageWidth] = useState(440);

  const animRef = useRef<{
    theta: number;
    omega: number;
    isToolHovered: boolean;
    isDragging: boolean;
    hasMoved: boolean;
    startX: number;
    lastX: number;
    lastTime: number;
    glideOmega: number;
    seek: {
      active: boolean;
      startTheta: number;
      targetTheta: number;
      elapsed: number;
      dur: number;
    };
  }>({
    theta: 0.35,
    omega: BASE_ANGULAR_SPEED,
    isToolHovered: false,
    isDragging: false,
    hasMoved: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    glideOmega: 0,
    seek: {
      active: false,
      startTheta: 0,
      targetTheta: 0,
      elapsed: 0,
      dur: 0.52,
    },
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => setStageWidth(el.clientWidth || 440);
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!aboutOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (aboutWrapRef.current && !aboutWrapRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAboutOpen(false);
    };
    window.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onEsc);
    };
  }, [aboutOpen]);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    const count = ORBIT_TOOLS.length;
    const scaleFactor = Math.min(1, stageWidth / 420);
    const rx = 216 * scaleFactor;
    const ry = 70 * scaleFactor;
    const cosTilt = Math.cos(ORBIT_TILT_RAD);
    const sinTilt = Math.sin(ORBIT_TILT_RAD);

    const frame = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const st = animRef.current;

      if (st.seek.active) {
        st.seek.elapsed += dt;
        const t = Math.min(1, st.seek.elapsed / st.seek.dur);
        const ease = 1 - Math.pow(1 - t, 3);
        st.theta = st.seek.startTheta + (st.seek.targetTheta - st.seek.startTheta) * ease;
        if (t >= 1) {
          st.seek.active = false;
          st.theta = st.seek.targetTheta;
        }
      } else if (!st.isDragging) {
        if (Math.abs(st.glideOmega) > 0.01) {
          st.theta += st.glideOmega * dt;
          st.glideOmega *= Math.exp(-dt / GLIDE_TAU);
        } else {
          st.glideOmega = 0;
          const targetSpeed = st.isToolHovered ? 0.1 : BASE_ANGULAR_SPEED;
          st.omega += (targetSpeed - st.omega) * (1 - Math.exp(-dt / SMOOTH_TAU));
          st.theta += st.omega * dt;
        }
      }

      for (let i = 0; i < count; i++) {
        const el = iconRefs.current[i];
        if (!el) continue;

        const th = st.theta + (i * 2 * Math.PI) / count;
        const cosTh = Math.cos(th);
        const sinTh = Math.sin(th);

        const u = rx * cosTh;
        const v = ry * sinTh;
        const x = u * cosTilt - v * sinTilt;
        const y = u * sinTilt + v * cosTilt;

        const isFront = sinTh >= -0.1;
        const depthNorm = (1 + sinTh) / 2;
        const scale = 0.8 + depthNorm * 0.28;
        const opacity = isFront ? 0.94 + depthNorm * 0.06 : 0.36 + depthNorm * 0.42;
        const zIndex = isFront ? 35 + Math.round(depthNorm * 15) : 6 + Math.round(depthNorm * 8);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [stageWidth]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const st = animRef.current;
    st.isDragging = true;
    st.hasMoved = false;
    st.startX = e.clientX;
    st.lastX = e.clientX;
    st.lastTime = performance.now();
    st.glideOmega = 0;
    st.seek.active = false;
    setFocusedIdx(null);
    setIsDraggingUI(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = animRef.current;
    if (!st.isDragging) return;
    const now = performance.now();
    const dx = e.clientX - st.lastX;
    if (Math.abs(e.clientX - st.startX) > DRAG_THRESHOLD) {
      st.hasMoved = true;
    }
    const dt = Math.max((now - st.lastTime) / 1000, 0.004);
    const dTheta = dx * 0.0085;
    st.theta += dTheta;
    st.glideOmega = st.glideOmega * 0.55 + (dTheta / dt) * 0.45;
    st.lastX = e.clientX;
    st.lastTime = now;
  };

  const handlePointerUp = () => {
    const st = animRef.current;
    if (!st.isDragging) return;
    st.isDragging = false;
    setIsDraggingUI(false);
    if (!st.hasMoved) {
      st.glideOmega = 0;
    }
  };

  const focusTool = (idx: number) => {
    playClick();
    const st = animRef.current;
    const count = ORBIT_TOOLS.length;
    const offset = (idx * 2 * Math.PI) / count;
    const targetTheta = Math.PI * 0.46;
    const currentDisplay = st.theta + offset;
    let delta = (targetTheta - currentDisplay) % (Math.PI * 2);
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;

    st.seek.active = true;
    st.seek.startTheta = st.theta;
    st.seek.targetTheta = st.theta + delta;
    st.seek.elapsed = 0;
    st.seek.dur = 0.52;
    st.glideOmega = 0;
    setFocusedIdx(idx);
  };

  return (
    <div className="relative w-full max-w-[490px] mx-auto select-none">
      {/* Cardless Interactive Stage: Clean Open Portrait, Lowered 3D Orbit, Grounded ABOUT ME + Quick-Bio Row */}
      <div
        ref={stageRef}
        onMouseEnter={() => playHover()}
        onMouseLeave={() => {
          animRef.current.isToolHovered = false;
          setHoveredIdx(null);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full h-[465px] sm:h-[525px] flex flex-col items-center justify-end pt-2 pb-2 touch-pan-y overflow-visible ${
          isDraggingUI ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Soft Ambient Atmosphere Glow Behind Open Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-[2]"
        >
          <div
            className="w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] rounded-full blur-3xl opacity-35 dark:opacity-25 -translate-x-6 -translate-y-4 transition-colors duration-500"
            style={{ backgroundColor: "var(--accent-primary)" }}
          />
          <div
            className="w-[210px] h-[210px] rounded-full blur-3xl opacity-30 dark:opacity-20 translate-x-8 translate-y-10 transition-colors duration-500"
            style={{ backgroundColor: "var(--accent-highlight)" }}
          />
        </div>

        {/* Larger Open Upright Cutout Portrait */}
        <div className="relative z-20 flex-1 w-full flex items-end justify-center px-2 overflow-visible">
          {!portraitError ? (
            <img
              src="/assets/spikey-portrait.png"
              alt="Spikey — Graphic Designer & Motion Artist"
              draggable={false}
              decoding="sync"
              referrerPolicy="no-referrer"
              onError={() => setPortraitError(true)}
              className="w-[90%] max-w-[376px] h-[98%] max-h-[438px] object-contain object-bottom pointer-events-none drop-shadow-[0_18px_28px_rgba(17,18,21,0.28)]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-center p-6">
              <div>
                <div className="font-display text-3xl text-[#111215] dark:text-[#FAF8F4]">
                  SPIKEY
                </div>
                <div className="text-xs text-[#5A5D66] dark:text-[#A4A8B4] mt-1">
                  Graphic &amp; Motion Designer
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Grounded Horizontal Divider + Centered "◆ ABOUT ME ◆" & Quick-Bio Icon Flush Below Portrait */}
        <div
          className={`relative w-full max-w-[400px] -mt-1 flex items-center justify-center ${
            aboutOpen ? "z-[60]" : "z-40"
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#111215]/16 dark:bg-white/15"
          />

          <div className="relative flex items-center gap-2">
            <button
              type="button"
              data-sound-custom="true"
              onClick={() => {
                playClick();
                onGoAbout();
              }}
              className="relative inline-flex items-center gap-2.5 rounded-full border border-[#111215]/18 dark:border-white/20 bg-[#FFFDF7] dark:bg-[#171922] hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] px-4 py-1.5 font-mono-ui text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#111215] dark:text-[#FAF8F4] shadow-[0_8px_20px_rgba(17,18,21,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <span
                aria-hidden="true"
                className="text-[10px] leading-none transition-colors duration-300"
                style={{ color: "var(--accent-primary)" }}
              >
                ◆
              </span>
              <span>ABOUT ME</span>
              <span
                aria-hidden="true"
                className="text-[10px] leading-none transition-colors duration-300"
                style={{ color: "var(--accent-secondary)" }}
              >
                ◆
              </span>
            </button>

            <div ref={aboutWrapRef} className="relative">
              <button
                type="button"
                data-sound-custom="true"
                aria-expanded={aboutOpen}
                aria-label="Quick bio"
                title="Quick bio"
                onClick={() => {
                  playClick();
                  setAboutOpen((open) => !open);
                }}
                className={`w-8 h-8 rounded-full border backdrop-blur-md flex items-center justify-center shadow-[0_8px_20px_rgba(17,18,21,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  aboutOpen
                    ? "bg-[var(--accent-highlight)] text-[#111215] border-[#111215]"
                    : "bg-[#FFFDF7] dark:bg-[#171922] text-[#111215] dark:text-[#FAF8F4] border-[#111215]/18 dark:border-white/20 hover:bg-[var(--accent-highlight)] hover:text-[#111215] hover:border-[#111215]"
                }`}
              >
                {aboutOpen ? <X className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </button>

              <AnimatePresence>
                {aboutOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 bottom-full mb-2.5 w-[258px] rounded-2xl border border-[#111215]/15 dark:border-white/20 bg-white/95 dark:bg-[#171A23]/95 backdrop-blur-xl p-4 shadow-[0_18px_40px_rgba(17,18,21,0.28)] text-left z-50"
                  >
                    <div className="flex items-center justify-between font-mono-ui text-[9px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4]">
                      <span>ABOUT ME</span>
                      <span className="font-bold" style={{ color: atmosphere.lightTextColor }}>
                        5+ YRS · CHENNAI
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#111215] dark:text-[#FAF8F4] leading-relaxed">
                      I&apos;m Spikey—crafting logos, packaging systems, editorial print, and
                      expressive 2D motion with human rhythm.
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-[#111215]/10 dark:border-white/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setAboutOpen(false);
                          onGoAbout();
                        }}
                        className="inline-flex items-center gap-1 font-mono-ui text-[10px] font-bold uppercase tracking-[0.08em] text-[#111215] dark:text-[var(--accent-highlight)] hover:underline cursor-pointer"
                      >
                        <span>Full bio</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setAboutOpen(false);
                          onCollaborate();
                        }}
                        className="rounded-lg px-2.5 py-1 font-mono-ui text-[10px] font-bold uppercase tracking-[0.06em] cursor-pointer"
                        style={{
                          backgroundColor: atmosphere.primary,
                          color: atmosphere.onPrimary,
                        }}
                      >
                        Say hello
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Continuously Moving Orbiting Tool Icons Container — Shifted Lower Across Chest */}
        <div className="absolute inset-0">
          {ORBIT_TOOLS.map((tool, idx) => {
            const active = hoveredIdx === idx || focusedIdx === idx;
            return (
              <button
                key={tool.slug}
                ref={(el) => {
                  iconRefs.current[idx] = el;
                }}
                type="button"
                data-sound-custom="true"
                aria-label={`Inspect ${tool.name}`}
                onMouseEnter={() => {
                  animRef.current.isToolHovered = true;
                  setHoveredIdx(idx);
                }}
                onMouseLeave={() => {
                  animRef.current.isToolHovered = false;
                  setHoveredIdx(null);
                }}
                onClick={() => focusTool(idx)}
                className="absolute left-1/2 top-[67%] -translate-x-1/2 -translate-y-1/2 rounded-xl flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] border-2 will-change-transform"
                style={{
                  width: 44,
                  height: 44,
                  backgroundColor: tool.tileBg,
                  borderColor: active ? atmosphere.highlight : "rgba(255,255,255,0.7)",
                  boxShadow: active
                    ? `0 0 0 2px ${atmosphere.highlight}, 0 10px 20px rgba(17,18,21,0.32)`
                    : "0 8px 18px rgba(17,18,21,0.24)",
                }}
              >
                <ToolTileIcon
                  slug={tool.slug}
                  name={tool.name}
                  size={40}
                  active={active}
                  accentColor={tool.color}
                />
                {active && (
                  <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#111215]/90 backdrop-blur-md border border-[var(--accent-highlight)] px-2 py-0.5 font-mono-ui text-[10px] font-semibold text-[#FFFDF7] shadow-md">
                    {tool.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
