import React, { useRef, useState } from "react";
import {
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";
import { SERVICE_CATEGORIES, ServiceCategory } from "../data/portfolioData";
import { playClick, playHover } from "../utils/sound";

const MARQUEE_ITEMS = SERVICE_CATEGORIES.map((category, idx) => ({
  category,
  label: category.toUpperCase(),
  emphasized: idx % 2 === 0,
  star: idx % 2 === 0 ? ("primary" as const) : ("secondary" as const),
}));

export const MarqueeRibbon: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const directionFactor = useRef(1);
  const speedScaleRef = useRef(1);
  const [hoveredService, setHoveredService] = useState<ServiceCategory | null>(null);
  const [pinnedServices, setPinnedServices] = useState<Record<string, boolean>>({});
  const [pulseKey, setPulseKey] = useState<string | null>(null);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });

  // Always auto-scroll seamlessly (never freezes on hover; eases speed gently on hover)
  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;

    const vel = smoothVelocity.get();
    if (vel < -20) directionFactor.current = -1;
    else if (vel > 20) directionFactor.current = 1;

    const targetScale = hoveredService ? 0.55 : 1;
    speedScaleRef.current += (targetScale - speedScaleRef.current) * 0.12;

    const boost = Math.min(3.5, Math.abs(vel) / 450);
    const moveBy =
      directionFactor.current *
      (0.0095 + boost * 0.015) *
      speedScaleRef.current *
      (delta / 16.67);
    let next = baseX.get() - moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  // Purely interactive in-place selection/toggle — never opens any file or modal
  const handleToggleItem = (cat: ServiceCategory) => {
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

  const renderTrack = (keyPrefix: string) =>
    [0, 1, 2].map((repeatIdx) => (
      <div key={`${keyPrefix}-${repeatIdx}`} className="flex items-center shrink-0">
        {MARQUEE_ITEMS.map((item, idx) => {
          const isPinned = !!pinnedServices[item.category];
          const isHovered = hoveredService === item.category;
          const isPulsing = pulseKey === item.category;

          return (
            <React.Fragment key={`${keyPrefix}-${repeatIdx}-${idx}`}>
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
                  isPinned || isHovered
                    ? { backgroundColor: "var(--accent-highlight)" }
                    : undefined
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
    ));

  return (
    <div
      aria-label="Auto-scrolling interactive studio services ticker"
      className="relative w-full border-y border-[#111215]/14 dark:border-white/14 bg-[#FFFDF7]/92 dark:bg-[#14161D]/92 backdrop-blur-sm py-3 overflow-hidden select-none transition-colors duration-200"
    >
      {prefersReduced ? (
        <div className="flex flex-wrap items-center justify-center gap-y-2 px-4">
          {MARQUEE_ITEMS.map((item, idx) => {
            const isPinned = !!pinnedServices[item.category];
            return (
              <React.Fragment key={item.label}>
                <button
                  type="button"
                  data-sound-custom="true"
                  aria-pressed={isPinned}
                  onClick={() => handleToggleItem(item.category)}
                  className={`font-mono-ui text-[11px] tracking-[0.18em] uppercase px-3 py-1 rounded-full border cursor-pointer transition-colors ${
                    isPinned
                      ? "border-[#111215] text-[#111215] font-bold"
                      : item.emphasized
                        ? "border-transparent font-bold text-[#111215] dark:text-[#FAF8F4] hover:border-[#111215] hover:bg-[var(--accent-highlight)] hover:text-[#111215]"
                        : "border-transparent text-[#5A5D66] dark:text-[#A4A8B4] hover:border-[#111215] hover:bg-[var(--accent-highlight)] hover:text-[#111215]"
                  }`}
                  style={isPinned ? { backgroundColor: "var(--accent-highlight)" } : undefined}
                >
                  {item.label}
                </button>
                {idx < MARQUEE_ITEMS.length - 1 && (
                  <span
                    aria-hidden="true"
                    style={{
                      color:
                        item.star === "primary"
                          ? "var(--accent-primary)"
                          : "var(--accent-secondary)",
                    }}
                  >
                    ✦
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      ) : (
        <MarqueeInner baseX={baseX}>{renderTrack("m")}</MarqueeInner>
      )}
    </div>
  );
};

const MarqueeInner: React.FC<{
  baseX: ReturnType<typeof useMotionValue<number>>;
  children: React.ReactNode;
}> = ({ baseX, children }) => {
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame(() => {
    if (ref.current) {
      ref.current.style.transform = `translate3d(${baseX.get()}%, 0, 0)`;
    }
  });

  return (
    <div ref={ref} className="flex w-max items-center will-change-transform">
      {children}
      {children}
    </div>
  );
};
