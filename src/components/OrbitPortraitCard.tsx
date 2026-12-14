import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { ORBIT_TOOLS } from "../data/portfolioData";
import { ToolTileIcon } from "./ToolLogos";
import { playClick, playFlip, playHover } from "../utils/sound";

interface OrbitPortraitCardProps {
  onGoAbout: () => void;
  onCollaborate: () => void;
}

const ORBIT_TILT_RAD = (-26 * Math.PI) / 180;
const BASE_ANGULAR_SPEED = 0.48;
const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 5;

export const OrbitPortraitCard: React.FC<OrbitPortraitCardProps> = ({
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

          // Lower/front arc (sinTh >= -0.15) orbits IN FRONT across the yellow swoosh line;
          // Upper/back arc (sinTh < -0.15) glides BEHIND the arched portrait card.
          const isFront = sinTh >= -0.15;
          const depthNorm = (1 + sinTh) / 2;
          const scale = 0.84 + depthNorm * 0.24;
          const opacity = isFront ? 0.9 + depthNorm * 0.1 : 0.36 + depthNorm * 0.46;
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

  return (
    <div className="relative w-full max-w-[465px] mx-auto select-none">
      {/* Outer Soft Blush Rounded Card matching exact reference proportions */}
      <div className="relative rounded-[34px] bg-[#FFEAF1] px-5 pt-7 pb-5 sm:px-7 sm:pt-9 sm:pb-6 shadow-[0_18px_45px_rgba(15,15,15,0.06)] overflow-visible">
        {/* Top-Right Lime Jagged Starburst overlapping outer corner (exact match to screenshot) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -right-4 sm:-right-5 w-20 h-20 z-30 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(parallax.x * 7).toFixed(1)}px, ${(parallax.y * 7).toFixed(1)}px, 0)`,
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            {/* Hard Black Offset Shadow */}
            <path
              d="M50 4 L58 17 L72 9 L73 24 L89 22 L83 37 L96 44 L84 55 L92 69 L77 72 L78 88 L63 83 L56 96 L45 84 L31 92 L28 77 L12 78 L17 63 L4 56 L16 45 L8 31 L23 28 L22 12 L37 17 Z"
              fill="#0F0F0F"
              transform="translate(3.5, 4)"
            />
            {/* Lime Starburst Body */}
            <path
              d="M50 4 L58 17 L72 9 L73 24 L89 22 L83 37 L96 44 L84 55 L92 69 L77 72 L78 88 L63 83 L56 96 L45 84 L31 92 L28 77 L12 78 L17 63 L4 56 L16 45 L8 31 L23 28 L22 12 L37 17 Z"
              fill="#BCE522"
              stroke="#0F0F0F"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* 4-Point Black Star Center */}
            <path d="M50 30 L55 45 L70 50 L55 55 L50 70 L45 55 L30 50 L45 45 Z" fill="#0F0F0F" />
          </svg>
        </div>

        {/* Interactive Stage: Torn Papers + Orbit Track + Arched Portrait + Front Stickers */}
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
          className={`relative w-full h-[380px] sm:h-[430px] flex items-end justify-center touch-pan-y overflow-visible ${
            isFlipped ? "" : isDraggingUI ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Torn Speckled & Hot Pink Paper Scraps Behind the Arch (z-5) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              transform: `translate3d(${(parallax.x * -4).toFixed(1)}px, ${(parallax.y * -4).toFixed(1)}px, 0)`,
              transition: "transform 220ms ease-out",
            }}
          >
            {/* Left Torn Speckled Ivory Paper Scrap */}
            <div
              className="absolute left-2 sm:left-5 top-[27%] w-24 sm:w-28 h-36 sm:h-44 -rotate-[14deg] shadow-sm"
              style={{
                backgroundColor: "#F6EFE2",
                backgroundImage: "radial-gradient(rgba(15,15,15,0.22) 1px, transparent 1px)",
                backgroundSize: "9px 9px",
                clipPath:
                  "polygon(6% 4%, 92% 0%, 100% 94%, 84% 100%, 4% 88%, 0% 56%, 5% 32%)",
              }}
            />

            {/* Lower-Left Torn Hot Pink Paper Scrap */}
            <div
              className="absolute left-3 sm:left-7 bottom-[10%] w-24 sm:w-28 h-24 sm:h-28 -rotate-[18deg]"
              style={{
                backgroundColor: "#FF2E8B",
                backgroundImage: "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
                backgroundSize: "10px 10px",
                clipPath:
                  "polygon(12% 0%, 96% 10%, 100% 88%, 74% 100%, 6% 86%, 0% 42%)",
              }}
            />

            {/* Lower-Right Torn Coral + Speckled Paper Scraps */}
            <div
              className="absolute right-3 sm:right-6 bottom-[12%] w-24 sm:w-28 h-24 sm:h-28 rotate-[12deg]"
              style={{
                backgroundColor: "#F6EFE2",
                backgroundImage: "radial-gradient(rgba(15,15,15,0.22) 1px, transparent 1px)",
                backgroundSize: "9px 9px",
                clipPath:
                  "polygon(8% 8%, 94% 0%, 100% 78%, 76% 98%, 4% 90%, 0% 35%)",
              }}
            />
            <div
              className="absolute right-6 sm:right-10 bottom-[21%] w-16 sm:w-20 h-16 sm:h-20 rotate-[18deg]"
              style={{
                backgroundColor: "#FF6A4D",
                clipPath: "polygon(0% 14%, 88% 0%, 100% 84%, 14% 100%)",
              }}
            />
          </div>

          {/* Back-Arc Orbital Loop SVG (z-10, passes BEHIND the portrait arch, lowered to yellow swoosh line) */}
          {!isFlipped && (
            <svg
              aria-hidden="true"
              viewBox="0 0 500 500"
              className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
            >
              <g transform="translate(250 360) rotate(-26)">
                <path
                  d="M -222 0 A 222 74 0 0 1 222 0"
                  fill="none"
                  stroke="#0F0F0F"
                  strokeOpacity="0.28"
                  strokeWidth="1.8"
                  strokeDasharray="6 6"
                  className="animate-orbit-dash"
                />
              </g>
            </svg>
          )}

          {/* Three Black Accent Marks above top-right of arch */}
          <svg
            viewBox="0 0 48 36"
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-[18%] sm:right-[20%] w-10 h-8 z-[25]"
          >
            <path
              d="M6 26 L12 8 M20 28 L30 12 M28 32 L42 24"
              stroke="#0F0F0F"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Arched Portrait Frame Container at z-20 matching exact screenshot ratio (~68% width of blush card) */}
          <div className="perspective-1200 relative z-20 w-[272px] sm:w-[314px] h-[360px] sm:h-[410px]">
            {/* Hot Pink Offset Arch Shadow Layer behind main arch */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2.5 translate-y-1.5 rounded-t-[999px] rounded-b-[20px] bg-[#FF2E8B]"
            />

            {/* 3D Flip Arch Card */}
            <div
              className="preserve-3d relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
            >
              {/* FRONT FACE — Amber Arched Portrait */}
              <div
                className={`backface-hidden absolute inset-0 w-full h-full rounded-t-[999px] rounded-b-[20px] bg-[#F5A817] border-[2.5px] border-[#0F0F0F] overflow-hidden flex items-end justify-center ${
                  isFlipped ? "pointer-events-none" : ""
                }`}
              >
                {!portraitError ? (
                  <img
                    src="/assets/spikey-portrait.png"
                    alt="Spikey — Graphic Designer portrait"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-[91%] max-w-full object-contain object-bottom drop-shadow-[0_10px_18px_rgba(15,15,15,0.28)]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-center p-6">
                    <div>
                      <div className="font-display text-3xl text-[#0F0F0F]">SPIKEY</div>
                      <div className="text-xs text-[#0F0F0F]/75 mt-1">Graphic Designer</div>
                    </div>
                  </div>
                )}
              </div>

              {/* BACK FACE — Arched Dark Obsidian Studio Dossier */}
              <div
                className={`backface-hidden rotate-y-180 absolute inset-0 w-full h-full rounded-t-[999px] rounded-b-[20px] border-[2.5px] border-[#0F0F0F] bg-[#0F0F0F] text-[#FFFBF5] px-6 pt-14 pb-6 flex flex-col justify-between ${
                  isFlipped ? "" : "pointer-events-none"
                }`}
              >
                <div className="text-center">
                  <div className="font-mono-ui text-[9px] uppercase tracking-[0.16em] text-[#FF4D9D]">
                    STUDIO DOSSIER · CHENNAI
                  </div>
                  <h3 className="font-display text-2xl text-[#FFFBF5] mt-2">SPIKEY</h3>
                  <p className="text-[11px] text-[#A9E6FF] mt-0.5">
                    Graphic Designer &amp; Creative Technologist
                  </p>
                  <p className="text-xs text-white/75 leading-relaxed mt-3">
                    5+ years crafting brand identities, kinetic motion reels, foil packaging, and
                    interactive React builds.
                  </p>

                  {/* Core Toolkit */}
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
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-[#DDF35B] hover:bg-[#FF4D9D] text-[#0F0F0F] hover:text-white font-bold text-xs py-2 px-3 transition-colors cursor-pointer"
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
            </div>
          </div>

          {/* Front Collage Stickers (z-[25], tucked to exact screenshot edges around the 314px arch) */}
          {!isFlipped && (
            <div className="pointer-events-none absolute inset-0 z-[25] overflow-visible">
              {/* Top-Left Chartreuse Jagged Starburst */}
              <div
                className="absolute left-3 sm:left-5 top-6 sm:top-7 w-16 h-16 sm:w-[74px] sm:h-[74px]"
                style={{
                  transform: `translate3d(${(parallax.x * -5).toFixed(1)}px, ${(parallax.y * -5).toFixed(1)}px, 0)`,
                  transition: "transform 200ms ease-out",
                }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                  <path
                    d="M50 4 L58 17 L72 9 L73 24 L89 22 L83 37 L96 44 L84 55 L92 69 L77 72 L78 88 L63 83 L56 96 L45 84 L31 92 L28 77 L12 78 L17 63 L4 56 L16 45 L8 31 L23 28 L22 12 L37 17 Z"
                    fill="#0F0F0F"
                    transform="translate(3.5, 4)"
                  />
                  <path
                    d="M50 4 L58 17 L72 9 L73 24 L89 22 L83 37 L96 44 L84 55 L92 69 L77 72 L78 88 L63 83 L56 96 L45 84 L31 92 L28 77 L12 78 L17 63 L4 56 L16 45 L8 31 L23 28 L22 12 L37 17 Z"
                    fill="#DFFA53"
                    stroke="#0F0F0F"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M50 31 L55 45 L69 50 L55 55 L50 69 L45 55 L31 50 L45 45 Z"
                    fill="#0F0F0F"
                  />
                </svg>
              </div>

              {/* Mid-Left Black Loop Ink Squiggle */}
              <svg
                viewBox="0 0 110 90"
                className="absolute left-0 sm:left-2 top-[40%] w-20 sm:w-24 h-16 sm:h-20"
                style={{
                  transform: `translate3d(${(parallax.x * 4).toFixed(1)}px, ${(parallax.y * 4).toFixed(1)}px, 0)`,
                  transition: "transform 220ms ease-out",
                }}
              >
                <path
                  d="M16 64 C 24 38, 72 8, 88 22 C 98 31, 44 68, 30 58 C 20 50, 76 32, 92 42 C 102 49, 44 76, 18 72"
                  fill="none"
                  stroke="#0F0F0F"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Upper-Right Hot Pink 6-Point Star Sticker with (+) */}
              <div
                className="absolute right-1 sm:right-3 top-[22%] w-16 h-16 sm:w-[70px] sm:h-[70px]"
                style={{
                  transform: `translate3d(${(parallax.x * 6).toFixed(1)}px, ${(parallax.y * -4).toFixed(1)}px, 0)`,
                  transition: "transform 200ms ease-out",
                }}
              >
                <svg viewBox="0 0 80 80" className="w-full h-full overflow-visible">
                  <path
                    d="M40 4 L49 23 L70 16 L59 35 L76 48 L55 52 L60 73 L40 60 L20 73 L25 52 L4 48 L21 35 L10 16 L31 23 Z"
                    fill="#0F0F0F"
                    transform="translate(2.5, 3.5)"
                  />
                  <path
                    d="M40 4 L49 23 L70 16 L59 35 L76 48 L55 52 L60 73 L40 60 L20 73 L25 52 L4 48 L21 35 L10 16 L31 23 Z"
                    fill="#FF2E8B"
                    stroke="#0F0F0F"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="40" cy="40" r="8" fill="#0F0F0F" />
                  <path d="M40 36 V44 M36 40 H44" stroke="#FFFBF5" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>

              {/* Mid-Right Small 4-Point Yellow Sparkle Star */}
              <svg
                viewBox="0 0 40 40"
                className="absolute right-4 sm:right-6 top-[53%] w-8 h-8"
              >
                <path
                  d="M20 3 L24 16 L37 20 L24 24 L20 37 L16 24 L3 20 L16 16 Z"
                  fill="#DFFA53"
                  stroke="#0F0F0F"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Bottom-Left Hot Pink 6-Point Star Sticker with (+) */}
              <div
                className="absolute left-1 sm:left-2 -bottom-1 w-16 h-16 sm:w-[70px] sm:h-[70px]"
                style={{
                  transform: `translate3d(${(parallax.x * -6).toFixed(1)}px, ${(parallax.y * 5).toFixed(1)}px, 0)`,
                  transition: "transform 200ms ease-out",
                }}
              >
                <svg viewBox="0 0 80 80" className="w-full h-full overflow-visible">
                  <path
                    d="M40 4 L49 23 L70 16 L59 35 L76 48 L55 52 L60 73 L40 60 L20 73 L25 52 L4 48 L21 35 L10 16 L31 23 Z"
                    fill="#0F0F0F"
                    transform="translate(2.5, 3.5)"
                  />
                  <path
                    d="M40 4 L49 23 L70 16 L59 35 L76 48 L55 52 L60 73 L40 60 L20 73 L25 52 L4 48 L21 35 L10 16 L31 23 Z"
                    fill="#FF2E8B"
                    stroke="#0F0F0F"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="40" cy="40" r="8" fill="#0F0F0F" />
                  <path d="M40 36 V44 M36 40 H44" stroke="#FFFBF5" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          )}

          {/* Front-Arc Orbital Loop SVG (z-[28], passes IN FRONT across the lower portrait) */}
          {!isFlipped && (
            <svg
              aria-hidden="true"
              viewBox="0 0 500 500"
              className="pointer-events-none absolute inset-0 w-full h-full z-[28] overflow-visible"
            >
              <g transform="translate(250 360) rotate(-26)">
                <path
                  d="M -222 0 A 222 74 0 0 0 222 0"
                  fill="none"
                  stroke="#0F0F0F"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="animate-orbit-dash"
                />
              </g>
            </svg>
          )}

          {/* Orbiting Tool Icons (-26 deg tilted ellipse, lowered to top-[72%] along yellow swoosh line) */}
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
                  className="absolute left-1/2 top-[72%] -translate-x-1/2 -translate-y-1/2 rounded-xl flex items-center justify-center cursor-pointer transition-[box-shadow,border-color] duration-200 focus:outline-none border-2"
                  style={{
                    width: 44,
                    height: 44,
                    backgroundColor: tool.tileBg,
                    borderColor: active ? tool.color : "#0F0F0F",
                    boxShadow: active
                      ? `0 0 0 2px ${tool.color}, 0 8px 18px rgba(15,15,15,0.28)`
                      : "0 6px 14px rgba(15,15,15,0.24)",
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
                    <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0F0F0F] border border-[#DDF35B]/70 px-2.5 py-0.5 font-mono-ui text-[10px] font-medium text-[#FFFBF5] shadow-md">
                      {tool.name}
                    </span>
                  )}
                </button>
              );
            })}
        </div>

        {/* Bottom White Pill Bar matching Screenshot ("SPIKEY STUDIO ... DESIGN IN MOTION ↗") — Clickable to flip 3D Studio Dossier */}
        <button
          type="button"
          data-sound-custom="true"
          onClick={toggleFlip}
          title={isFlipped ? "Flip back to portrait" : "Click to flip for Studio Bio"}
          className="relative z-30 mt-1 w-full rounded-full bg-white hover:bg-[#DDF35B] border-2 border-[#0F0F0F] shadow-[0_3px_0_#0F0F0F] px-5 py-2.5 flex items-center justify-between font-mono-ui text-[11px] sm:text-xs uppercase tracking-[0.08em] text-[#0F0F0F] transition-colors cursor-pointer"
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
    </div>
  );
};
