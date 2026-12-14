import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ORBIT_TOOLS } from "../data/portfolioData";
import { ToolTileIcon } from "./ToolLogos";
import { playClick, playFlip, playHover } from "../utils/sound";
import { AtmosphereTheme, ATMOSPHERES } from "../utils/theme";

interface OrbitPortraitCardProps {
  atmosphere?: AtmosphereTheme;
  onGoAbout: () => void;
  onCollaborate: () => void;
}

const ORBIT_TILT_RAD = (-24 * Math.PI) / 180;
const BASE_ANGULAR_SPEED = 0.48;
const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 5;

export const OrbitPortraitCard: React.FC<OrbitPortraitCardProps> = ({
  atmosphere = ATMOSPHERES.solar,
  onGoAbout,
  onCollaborate,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [stageWidth, setStageWidth] = useState(440);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const animRef = useRef<{
    theta: number;
    omega: number;
    isHoverPaused: boolean;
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
    theta: 0.25,
    omega: BASE_ANGULAR_SPEED,
    isHoverPaused: false,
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
      dur: 0.55,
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
    let rafId = 0;
    let lastTs = performance.now();
    const count = ORBIT_TOOLS.length;
    const scaleFactor = Math.min(1, stageWidth / 420);
    const rx = 212 * scaleFactor;
    const ry = 72 * scaleFactor;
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
          const targetSpeed = st.isHoverPaused || isFlipped ? 0 : BASE_ANGULAR_SPEED;
          st.omega += (targetSpeed - st.omega) * (1 - Math.exp(-dt / SMOOTH_TAU));
          st.theta += st.omega * dt;
        }
      }

      if (!isFlipped) {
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

          const isFront = sinTh >= -0.15;
          const depthNorm = (1 + sinTh) / 2;
          const scale = 0.84 + depthNorm * 0.24;
          const opacity = isFront ? 0.92 + depthNorm * 0.08 : 0.38 + depthNorm * 0.44;
          const zIndex = isFront ? 35 + Math.round(depthNorm * 15) : 6 + Math.round(depthNorm * 8);

          el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(zIndex);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [stageWidth, isFlipped]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (isFlipped) return;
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
    const stage = stageRef.current;
    if (stage) {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setParallax({
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      });
    }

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
    const targetTheta = Math.PI * 0.42;
    const currentDisplay = st.theta + offset;
    let delta = (targetTheta - currentDisplay) % (Math.PI * 2);
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;

    st.seek.active = true;
    st.seek.startTheta = st.theta;
    st.seek.targetTheta = st.theta + delta;
    st.seek.elapsed = 0;
    st.seek.dur = 0.55;
    st.glideOmega = 0;
    setFocusedIdx(idx);
  };

  const toggleFlip = () => {
    playFlip();
    setIsFlipped((prev) => !prev);
  };

  const cardSurface = atmosphere.id === "lime" ? "#FF4820" : atmosphere.primary;

  return (
    <div className="relative w-full max-w-[475px] mx-auto select-none">
      {/* Interactive Stage: Tilted Graphic Card + Sunburst + Crisp Upright Portrait + Existing 3D Orbit */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          animRef.current.isHoverPaused = true;
          playHover();
        }}
        onMouseLeave={() => {
          animRef.current.isHoverPaused = false;
          setHoveredIdx(null);
          setParallax({ x: 0, y: 0 });
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full h-[430px] sm:h-[480px] flex items-center justify-center touch-pan-y overflow-visible ${
          isFlipped ? "" : isDraggingUI ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Top-Left Yellow/Highlight Jagged Sunburst behind tilted card */}
        {!isFlipped && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-2 sm:left-4 w-36 h-36 sm:w-44 sm:h-44 z-[4] transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${(parallax.x * -7).toFixed(1)}px, ${(parallax.y * -7).toFixed(1)}px, 0) rotate(-8deg)`,
            }}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
              <path
                d="M60 4 L71 25 L94 14 L90 38 L115 44 L98 62 L114 82 L89 85 L93 109 L70 98 L58 117 L46 97 L23 107 L27 83 L3 78 L19 60 L4 40 L29 37 L25 13 L48 25 Z"
                fill={atmosphere.highlight}
                stroke="#111215"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {/* Back-Arc Orbital Loop SVG (z-10, passes BEHIND the tilted card) */}
        {!isFlipped && (
          <svg
            aria-hidden="true"
            viewBox="0 0 500 500"
            className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
          >
            <g transform="translate(250 325) rotate(-24)">
              <path
                d="M -226 0 A 226 76 0 0 1 226 0"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1.9"
                strokeDasharray="6 6"
                className="animate-orbit-dash text-[#111215] dark:text-[#FAF8F4]"
              />
            </g>
          </svg>
        )}

        {/* Card Container (NO nested preserve-3d/backface-hidden rasterization so portrait stays pixel-sharp) */}
        <div className="relative z-20 w-[290px] sm:w-[336px] h-[375px] sm:h-[422px]">
          <AnimatePresence mode="wait" initial={false}>
            {!isFlipped ? (
              <motion.div
                key="portrait-front"
                initial={{ opacity: 0, scaleX: 0.86 }}
                animate={{ opacity: 1, scaleX: 1 }}
                exit={{ opacity: 0, scaleX: 0.86 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full flex items-end justify-center"
              >
                {/* Tilted Graphic Card Background + Hard Shadow + Sculpted Cutout (separate from upright PNG!) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -rotate-[6deg] transition-transform duration-300 ease-out"
                >
                  {/* Hard Offset Studio Shadow Layer */}
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-[#111215] dark:bg-[var(--accent-highlight)]" />

                  {/* Colored Card Surface */}
                  <div
                    className="relative w-full h-full rounded-[28px] border-[2.5px] border-[#111215] dark:border-white/30 overflow-hidden transition-colors duration-300"
                    style={{ backgroundColor: cardSurface }}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/12" />

                    {/* Sculpted Neutral Organic Cutout Silhouette */}
                    <svg
                      viewBox="0 0 320 380"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                    >
                      <path
                        d="M 78 135 C 48 142, 34 176, 52 204 C 36 226, 38 264, 62 288 C 88 314, 134 316, 178 298 C 224 280, 276 254, 282 214 C 288 184, 260 165, 240 164 C 266 138, 256 96, 224 88 C 194 80, 168 106, 152 118 C 134 102, 102 128, 78 135 Z"
                        fill="#EAE6DE"
                      />
                      <g transform="translate(50, 48) rotate(-8)">
                        <circle
                          cx="0"
                          cy="0"
                          r="17"
                          fill="#FFFDF7"
                          stroke="#111215"
                          strokeWidth="2.4"
                        />
                        <path
                          d="M0 -8 L2.5 -2.5 L8 0 L2.5 2.5 L0 8 L-2.5 2.5 L-8 0 L-2.5 -2.5 Z"
                          fill="#111215"
                        />
                      </g>
                    </svg>
                  </div>
                </div>

                {/* Unrotated Pixel-Sharp Portrait Clipping Cleanly at Card Bottom */}
                <div className="relative z-10 w-[280px] sm:w-[324px] h-[366px] sm:h-[412px] -rotate-[6deg] rounded-[28px] overflow-hidden flex items-end justify-center pointer-events-none">
                  {/* Counter-rotate image wrapper ONLY in CSS? No — keep portrait inside upright overlay clipped cleanly! */}
                </div>

                {/* Razor-Sharp Upright Portrait Rendered at 1:1 Native Resolution (NO CSS rotate or filter blur!) */}
                {!portraitError ? (
                  <img
                    src="/assets/spikey-portrait.png"
                    alt="Spikey — Graphic Designer & Motion Artist"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="absolute bottom-[10px] left-1/2 -translate-x-1/2 z-10 w-[86%] h-[86%] max-w-full object-contain object-bottom"
                  />
                ) : (
                  <div className="relative z-10 w-full h-full flex items-center justify-center text-center p-6">
                    <div>
                      <div className="font-display text-3xl text-[#FFFDF7]">SPIKEY</div>
                      <div className="text-xs text-[#FFFDF7]/85 mt-1">
                        Graphic &amp; Motion Designer
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="portrait-back"
                initial={{ opacity: 0, scaleX: 0.86 }}
                animate={{ opacity: 1, scaleX: 1 }}
                exit={{ opacity: 0, scaleX: 0.86 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[28px]"
                  style={{ backgroundColor: "var(--accent-highlight)" }}
                />
                <div className="relative w-full h-full rounded-[28px] border-[2.5px] border-[#111215] bg-[#111215] text-[#FFFDF7] px-6 pt-8 pb-6 flex flex-col justify-between">
                  <div className="text-center">
                    <div
                      className="font-mono-ui text-[9px] uppercase tracking-[0.16em]"
                      style={{ color: atmosphere.highlight }}
                    >
                      STUDIO DOSSIER · CHENNAI
                    </div>
                    <h3 className="font-display text-2xl text-[#FFFDF7] mt-2">SPIKEY</h3>
                    <p className="text-[11px] text-[#A9E6FF] mt-0.5">
                      Brand, Packaging, Illustration &amp; 2D Motion
                    </p>
                    <p className="text-xs text-white/75 leading-relaxed mt-3">
                      5+ years crafting logos, brand identities, packaging, brochures,
                      illustrations, video edits, and 2D animations.
                    </p>

                    <div className="mt-4 pt-3 border-t border-white/12">
                      <div className="font-mono-ui text-[9px] text-white/50 uppercase mb-2">
                        Core Toolkit
                      </div>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {ORBIT_TOOLS.slice(0, 8).map((tool) => (
                          <span
                            key={tool.slug}
                            title={tool.name}
                            className="w-7 h-7 rounded-lg flex items-center justify-center border border-white/15"
                            style={{ backgroundColor: tool.tileBg }}
                          >
                            <ToolTileIcon
                              slug={tool.slug}
                              name={tool.name}
                              size={24}
                              active
                              accentColor={tool.color}
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 pt-2">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={onCollaborate}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-full font-bold text-xs py-2 px-3 transition-colors cursor-pointer hover:opacity-90"
                        style={{
                          backgroundColor: atmosphere.highlight,
                          color: "#111215",
                        }}
                      >
                        <span>Collaborate</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={onGoAbout}
                        className="flex-1 inline-flex items-center justify-center rounded-full border border-white/25 hover:border-[#A9E6FF] text-white text-xs font-medium py-2 px-3 transition-colors cursor-pointer"
                      >
                        Full Bio
                      </button>
                    </div>
                    <button
                      type="button"
                      data-sound-custom="true"
                      onClick={toggleFlip}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 py-1.5 text-[11px] text-white/85 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3 text-[#A9E6FF]" />
                      <span>Back to Portrait</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Front-Arc Orbital Loop SVG (z-[28], passes IN FRONT across the lower tilted card) */}
        {!isFlipped && (
          <svg
            aria-hidden="true"
            viewBox="0 0 500 500"
            className="pointer-events-none absolute inset-0 w-full h-full z-[28] overflow-visible"
          >
            <g transform="translate(250 325) rotate(-24)">
              <path
                d="M -226 0 A 226 76 0 0 0 226 0"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.7"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="animate-orbit-dash text-[#111215] dark:text-[#FAF8F4]"
              />
            </g>
          </svg>
        )}

        {/* Existing Orbiting Tool Icons (-24 deg tilted ellipse) */}
        {!isFlipped &&
          ORBIT_TOOLS.map((tool, idx) => {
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
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => focusTool(idx)}
                className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2 rounded-xl flex items-center justify-center cursor-pointer transition-[box-shadow,border-color] duration-200 focus:outline-none border-2"
                style={{
                  width: 44,
                  height: 44,
                  backgroundColor: tool.tileBg,
                  borderColor: active ? tool.color : "#111215",
                  boxShadow: active
                    ? `0 0 0 2px ${tool.color}, 0 8px 18px rgba(17,18,21,0.28)`
                    : "0 6px 14px rgba(17,18,21,0.24)",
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
                  <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#111215] border border-[#C8F542]/70 px-2.5 py-0.5 font-mono-ui text-[10px] font-medium text-[#FFFDF7] shadow-md">
                    {tool.name}
                  </span>
                )}
              </button>
            );
          })}
      </div>

      {/* Bottom Interactive Flip Bar */}
      <button
        type="button"
        data-sound-custom="true"
        onClick={toggleFlip}
        title={isFlipped ? "Flip back to portrait" : "Click to flip for Studio Bio"}
        className="relative z-30 mt-3 w-full rounded-full bg-white dark:bg-[#171A23] hover:bg-[var(--accent-highlight)] dark:hover:bg-[var(--accent-highlight)] border-2 border-[#111215] dark:border-white/25 shadow-[0_3px_0_#111215] dark:shadow-[0_3px_0_var(--accent-highlight)] px-5 py-2.5 flex items-center justify-between font-mono-ui text-[11px] sm:text-xs uppercase tracking-[0.08em] text-[#111215] dark:text-[#FAF8F4] dark:hover:text-[#111215] transition-colors cursor-pointer"
      >
        <span className="font-bold">SPIKEY STUDIO</span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span>{isFlipped ? "BACK TO PORTRAIT" : "DESIGN IN MOTION"}</span>
          {isFlipped ? (
            <RefreshCw className="w-3.5 h-3.5" />
          ) : (
            <ArrowUpRight className="w-3.5 h-3.5" />
          )}
        </span>
      </button>
    </div>
  );
};
