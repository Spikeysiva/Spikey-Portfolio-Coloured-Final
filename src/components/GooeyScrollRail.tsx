import React, { useEffect, useMemo, useRef, useState } from "react";
import { RoutePath } from "./Navbar";
import { playClick, playHover } from "../utils/sound";

interface GooeyScrollRailProps {
  activePath: RoutePath;
}

interface StopItem {
  label: string;
  pct: number;
}

const ROUTE_STOPS: Record<RoutePath, StopItem[]> = {
  "/": [
    { label: "HERO", pct: 0 },
    { label: "ABOUT", pct: 0.2 },
    { label: "NEEDS", pct: 0.4 },
    { label: "WORK", pct: 0.6 },
    { label: "PROCESS", pct: 0.8 },
    { label: "CONNECT", pct: 1 },
  ],
  "/about": [
    { label: "BIO", pct: 0 },
    { label: "PATH", pct: 0.34 },
    { label: "VALUES", pct: 0.68 },
    { label: "STACK", pct: 1 },
  ],
  "/projects": [
    { label: "INDEX", pct: 0 },
    { label: "SHOWCASE", pct: 0.5 },
    { label: "ARCHIVE", pct: 1 },
  ],
  "/playground": [
    { label: "TYPE", pct: 0 },
    { label: "FIGJAM", pct: 0.5 },
    { label: "EYE GAME", pct: 1 },
  ],
};

const SVG_W = 54;
const SVG_H = 264;
const TRACK_TOP = 24;
const TRACK_BOTTOM = 240;
const TRACK_SPAN = TRACK_BOTTOM - TRACK_TOP;
const CENTER_X = 27;

export const GooeyScrollRail: React.FC<GooeyScrollRailProps> = ({ activePath }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const bubbleRef = useRef<SVGCircleElement>(null);
  const tailBeadRef = useRef<SVGCircleElement>(null);
  const faceRef = useRef<SVGGElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);

  const [isActiveUI, setIsActiveUI] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pctText, setPctText] = useState(0);
  const [activeStopLabel, setActiveStopLabel] = useState("HERO");

  const stops = useMemo(() => ROUTE_STOPS[activePath] || ROUTE_STOPS["/"], [activePath]);

  const animRef = useRef({
    targetProgress: 0,
    currentProgress: 0,
    tailProgress: 0,
    dragging: false,
    scrollBurstUntil: 0,
    lastPctRounded: -1,
  });

  // Update target progress from native window scroll
  useEffect(() => {
    const readScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      animRef.current.targetProgress = next;
      animRef.current.scrollBurstUntil = performance.now() + 950;
    };

    readScroll();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
    };
  }, [activePath]);

  // Smooth elastic RAF loop driving the SVG gooey bubble + trailing droplet bead
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const st = animRef.current;

      // Elastic critically-damped lerp for main bubble and slower trailing goo bead
      const mainAlpha = 1 - Math.exp(-dt * 16);
      const tailAlpha = 1 - Math.exp(-dt * 7.5);
      st.currentProgress += (st.targetProgress - st.currentProgress) * mainAlpha;
      st.tailProgress += (st.currentProgress - st.tailProgress) * tailAlpha;

      const y = TRACK_TOP + st.currentProgress * TRACK_SPAN;
      const tailY = TRACK_TOP + st.tailProgress * TRACK_SPAN;
      const stretchSpeed = Math.min(1, Math.abs(st.currentProgress - st.tailProgress) * 14);

      if (bubbleRef.current) {
        bubbleRef.current.setAttribute("cy", y.toFixed(2));
        bubbleRef.current.setAttribute("r", (11.5 + stretchSpeed * 2.2).toFixed(2));
      }

      if (tailBeadRef.current) {
        tailBeadRef.current.setAttribute("cy", tailY.toFixed(2));
        tailBeadRef.current.setAttribute("r", (5.5 + stretchSpeed * 4.5).toFixed(2));
      }

      if (faceRef.current) {
        faceRef.current.setAttribute(
          "transform",
          `translate(${CENTER_X}, ${y.toFixed(2)}) scale(${(1 + stretchSpeed * 0.08).toFixed(3)})`
        );
      }

      if (calloutRef.current) {
        calloutRef.current.style.transform = `translate3d(0, ${(y - SVG_H / 2).toFixed(1)}px, 0)`;
      }

      const rounded = Math.round(st.targetProgress * 100);
      if (rounded !== st.lastPctRounded) {
        st.lastPctRounded = rounded;
        setPctText(rounded);

        // Pick closest stop label
        let best = stops[0];
        let minDist = Infinity;
        for (const s of stops) {
          const d = Math.abs(s.pct - st.targetProgress);
          if (d < minDist) {
            minDist = d;
            best = s;
          }
        }
        if (best) setActiveStopLabel(best.label);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [stops]);

  const scrollToClientY = (clientY: number, smooth: boolean) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relY = ((clientY - rect.top) / rect.height) * SVG_H;
    const clamped = Math.max(0, Math.min(1, (relY - TRACK_TOP) / TRACK_SPAN));
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    animRef.current.targetProgress = clamped;
    window.scrollTo({
      top: clamped * maxScroll,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    playClick();
    animRef.current.dragging = true;
    setIsDragging(true);
    setIsActiveUI(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrollToClientY(e.clientY, false);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!animRef.current.dragging) return;
    scrollToClientY(e.clientY, false);
  };

  const handlePointerUp = () => {
    if (!animRef.current.dragging) return;
    animRef.current.dragging = false;
    setIsDragging(false);
  };

  return (
    <aside
      aria-label="Interactive Gooey Bubble Scrollbar"
      onMouseEnter={() => {
        setIsActiveUI(true);
        playHover();
      }}
      onMouseLeave={() => {
        if (!isDragging) setIsActiveUI(false);
      }}
      className="fixed right-2.5 lg:right-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex items-center select-none pointer-events-auto"
    >
      {/* Pop-Out Expressive Bubble Tag Following the Active Droplet */}
      <div
        ref={calloutRef}
        aria-hidden="true"
        className={`pointer-events-none mr-1 rounded-full border-2 border-[#111215] dark:border-white/25 bg-[#FFFDF7] dark:bg-[#171A23] px-2.5 py-1 shadow-[3px_3px_0_#111215] dark:shadow-[3px_3px_0_var(--accent-highlight)] flex items-center gap-1.5 font-mono-ui text-[10px] font-bold uppercase tracking-[0.08em] text-[#111215] dark:text-[#FAF8F4] transition-opacity duration-200 whitespace-nowrap ${
          isActiveUI || isDragging ? "opacity-100" : "opacity-0"
        }`}
      >
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: "var(--accent-primary)" }}
        />
        <span>{activeStopLabel}</span>
        <span className="text-[#5A5D66] dark:text-[#A4A8B4] tabular-nums">{pctText}%</span>
      </div>

      {/* SVG Gooey Bubble Slider Rail */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        width={SVG_W}
        height={SVG_H}
        role="slider"
        aria-label="Page scroll position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pctText}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`overflow-visible touch-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <defs>
          {/* Classic SVG Metaball Gooey Filter */}
          <filter id="spikey-gooey-scroll" x="-60%" y="-20%" width="220%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5.2" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>

        {/* Subtle Base Rail Line */}
        <line
          x1={CENTER_X}
          y1={TRACK_TOP}
          x2={CENTER_X}
          y2={TRACK_BOTTOM}
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="text-[#111215] dark:text-[#FAF8F4]"
        />

        {/* Gooey Metaball Layer: Stop Beads + Stretched Trailing Droplet + Main Bubble */}
        <g filter="url(#spikey-gooey-scroll)">
          {/* Rail Stem inside Goo Filter for subtle surface adhesion */}
          <line
            x1={CENTER_X}
            y1={TRACK_TOP}
            x2={CENTER_X}
            y2={TRACK_BOTTOM}
            stroke="var(--accent-primary)"
            strokeOpacity="0.28"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Section Stop Nodes */}
          {stops.map((stop) => {
            const sy = TRACK_TOP + stop.pct * TRACK_SPAN;
            return (
              <circle
                key={stop.label}
                cx={CENTER_X}
                cy={sy}
                r="4.8"
                fill="var(--accent-primary)"
                fillOpacity="0.72"
              />
            );
          })}

          {/* Velocity-Stretched Trailing Liquid Bead */}
          <circle
            ref={tailBeadRef}
            cx={CENTER_X}
            cy={TRACK_TOP}
            r="6"
            fill="var(--accent-primary)"
          />

          {/* Primary Active Bubble */}
          <circle
            ref={bubbleRef}
            cx={CENTER_X}
            cy={TRACK_TOP}
            r="12"
            fill="var(--accent-primary)"
          />
        </g>

        {/* Crisp Un-Filtered Expressive Studio Smile Inside Active Bubble */}
        <g ref={faceRef} transform={`translate(${CENTER_X}, ${TRACK_TOP})`} pointerEvents="none">
          <circle
            cx="0"
            cy="0"
            r="11.5"
            fill="none"
            stroke="#111215"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <circle cx="-3.2" cy="-2" r="1.25" fill="var(--accent-on-primary)" />
          <circle cx="3.2" cy="-2" r="1.25" fill="var(--accent-on-primary)" />
          <path
            d="M -3.5 1.8 Q 0 5, 3.5 1.8"
            fill="none"
            stroke="var(--accent-on-primary)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </aside>
  );
};
