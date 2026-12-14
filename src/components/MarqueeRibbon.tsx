import React, { useEffect, useRef, useState } from "react";
import { SERVICE_CATEGORIES, ServiceCategory } from "../data/portfolioData";
import { playClick, playHover } from "../utils/sound";

const MARQUEE_ITEMS = SERVICE_CATEGORIES.map((category, idx) => ({
  category,
  label: category.toUpperCase(),
  emphasized: idx % 2 === 0,
  star: idx % 2 === 0 ? ("primary" as const) : ("secondary" as const),
}));

const BASE_SCROLL_SPEED = 54; // px/sec continuous orbital drift
const HOVER_SCROLL_SPEED = 14; // px/sec gentle glide while inspecting
const SMOOTH_TAU = 0.22;
const GLIDE_TAU = 0.78;
const DRAG_THRESHOLD = 5;

export const MarqueeRibbon: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const primarySetRef = useRef<HTMLDivElement>(null);

  const [hoveredService, setHoveredService] = useState<ServiceCategory | null>(null);
  const [pinnedServices, setPinnedServices] = useState<Record<string, boolean>>({});
  const [pulseKey, setPulseKey] = useState<string | null>(null);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const animRef = useRef({
    offset: 0,
    velocity: BASE_SCROLL_SPEED,
    glideVelocity: 0,
    isHovered: false,
    isDragging: false,
    hasMoved: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    setWidth: 0,
  });

  useEffect(() => {
    const measure = () => {
      if (primarySetRef.current) {
        animRef.current.setWidth = primarySetRef.current.offsetWidth || 1200;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (primarySetRef.current) ro.observe(primarySetRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const st = animRef.current;
      const loopW = st.setWidth || 1200;

      if (!st.isDragging) {
        if (Math.abs(st.glideVelocity) > 2) {
          st.offset -= st.glideVelocity * dt;
          st.glideVelocity *= Math.exp(-dt / GLIDE_TAU);
        } else {
          st.glideVelocity = 0;
          const targetSpeed = prefersReduced
            ? 14
            : st.isHovered
              ? HOVER_SCROLL_SPEED
              : BASE_SCROLL_SPEED;
          st.velocity += (targetSpeed - st.velocity) * (1 - Math.exp(-dt / SMOOTH_TAU));
          st.offset += st.velocity * dt;
        }
      }

      // Wrap seamlessly modulo single track set width
      if (loopW > 0) {
        st.offset = ((st.offset % loopW) + loopW) % loopW;
      }

      if (trackWrapperRef.current) {
        trackWrapperRef.current.style.transform = `translate3d(${-st.offset.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = animRef.current;
    st.isDragging = true;
    st.hasMoved = false;
    st.startX = e.clientX;
    st.lastX = e.clientX;
    st.lastTime = performance.now();
    st.glideVelocity = 0;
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
    st.offset -= dx;
    st.glideVelocity = st.glideVelocity * 0.55 + (dx / dt) * 0.45;
    st.lastX = e.clientX;
    st.lastTime = now;
  };

  const handlePointerUp = () => {
    const st = animRef.current;
    if (!st.isDragging) return;
    st.isDragging = false;
    setIsDraggingUI(false);
    if (!st.hasMoved) {
      st.glideVelocity = 0;
    }
  };

  const handleToggleItem = (cat: ServiceCategory) => {
    if (animRef.current.hasMoved) return;
    playClick();
    setPinnedServices((prev) => ({
      ...prev,
      [cat]: !prev[cat],
    }));
    setPulseKey(cat);
    window.setTimeout(() => {
      setPulseKey((curr) => (curr === cat ? null : curr));
    }, 320);
  };

  const renderSet = (keyPrefix: string, refProp?: React.Ref<HTMLDivElement>) => (
    <div ref={refProp} className="flex items-center shrink-0">
      {MARQUEE_ITEMS.map((item, idx) => {
        const isPinned = !!pinnedServices[item.category];
        const isHovered = hoveredService === item.category;
        const isPulsing = pulseKey === item.category;

        return (
          <React.Fragment key={`${keyPrefix}-${idx}`}>
            <button
              type="button"
              data-sound-custom="true"
              aria-pressed={isPinned}
              onMouseEnter={() => {
                setHoveredService(item.category);
                playHover();
              }}
              onMouseLeave={() => {
                setHoveredService((curr) => (curr === item.category ? null : curr));
              }}
              onClick={() => handleToggleItem(item.category)}
              className={`group relative mx-2.5 sm:mx-3.5 px-3.5 py-1.5 rounded-full font-mono-ui text-[11px] sm:text-xs tracking-[0.18em] uppercase whitespace-nowrap transition-all duration-150 cursor-pointer border select-none ${
                isPinned
                  ? "border-[#111215] dark:border-[#FFFDF7]/60 text-[#111215] font-bold shadow-[2px_2px_0_#111215] dark:shadow-[2px_2px_0_var(--accent-primary)] -translate-y-0.5"
                  : isHovered
                    ? "border-[#111215] dark:border-[#FFFDF7]/50 text-[#111215] font-bold shadow-[2px_2px_0_#111215] dark:shadow-[2px_2px_0_var(--accent-highlight)] -translate-y-0.5 scale-[1.03]"
                    : item.emphasized
                      ? "border-transparent font-bold text-[#111215] dark:text-[#FAF8F4]"
                      : "border-transparent font-medium text-[#5A5D66] dark:text-[#A4A8B4]"
              } ${isPulsing ? "scale-105" : ""}`}
              style={
                isPinned || isHovered ? { backgroundColor: "var(--accent-highlight)" } : undefined
              }
            >
              {isPinned && (
                <span
                  aria-hidden="true"
                  className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                  style={{ backgroundColor: "var(--accent-primary)" }}
                />
              )}
              {item.label}
            </button>
            <span
              aria-hidden="true"
              className={`text-xs leading-none select-none transition-transform duration-200 ${
                isHovered || isPinned ? "scale-125 rotate-45" : ""
              }`}
              style={{
                color:
                  item.star === "primary"
                    ? "var(--accent-primary)"
                    : "var(--accent-secondary)",
              }}
            >
              ✦
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <div
      ref={containerRef}
      aria-label="Auto-scrolling interactive studio services orbit ticker"
      onMouseEnter={() => {
        animRef.current.isHovered = true;
      }}
      onMouseLeave={() => {
        animRef.current.isHovered = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full border-y border-[#111215]/14 dark:border-white/14 bg-[#FFFDF7]/92 dark:bg-[#14161D]/92 backdrop-blur-sm py-3 overflow-hidden select-none transition-colors duration-200 touch-pan-y ${
        isDraggingUI ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Subtle orbital edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#FFFDF7] dark:from-[#14161D] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#FFFDF7] dark:from-[#14161D] to-transparent"
      />

      <div ref={trackWrapperRef} className="flex w-max items-center will-change-transform">
        {renderSet("set-0", primarySetRef)}
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderSet("set-1")}
        </div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderSet("set-2")}
        </div>
      </div>
    </div>
  );
};
