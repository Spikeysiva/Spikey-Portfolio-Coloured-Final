import React, { useId, useRef } from "react";
import {
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";

interface FlowingCurveRibbonProps {
  variant?: "about" | "works" | "playground";
}

const COPY_UNITS = {
  about:
    "SPIKEY STUDIO ✦ GRAPHIC DESIGNER ✦ 2D MOTION ✦ BRAND SYSTEMS ✦ CHENNAI ✦ ",
  works:
    "SELECTED WORKS ✦ BRAND IDENTITY ✦ PACKAGING ✦ VIDEO EDITING ✦ 2D ANIMATION ✦ ",
  playground:
    "PLAYGROUND ✦ TYPE LAB ✦ FIGJAM CANVAS ✦ DESIGN EYE ✦ EXPERIMENT ✦ ",
};

// Continuous looping thread ribbon with figure-8 loops sweeping down the page (behind content)
const THREAD_RIBBON_PATH = [
  "M 920 -40",
  "C 660 60, 140 80, 90 290",
  "C 45 480, 320 620, 620 560",
  "C 880 508, 960 310, 740 270",
  "C 520 230, 420 420, 580 590",
  "C 760 780, 1120 790, 1080 990",
  "C 1040 1180, 640 1160, 560 980",
  "C 480 800, 820 740, 840 940",
  "C 860 1160, 260 1240, 160 1450",
  "C 75 1630, 440 1760, 760 1640",
  "C 980 1555, 1140 1680, 1180 1860",
].join(" ");

export const FlowingCurveRibbon: React.FC<FlowingCurveRibbonProps> = ({
  variant = "about",
}) => {
  const prefersReduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const textPathRef = useRef<SVGTextPathElement>(null);
  const offsetRef = useRef(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 280, damping: 42 });

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const vel = smoothVelocity.get();
    const boost = Math.min(2.6, Math.abs(vel) / 420);
    const dir = vel < -30 ? -1 : 1;

    offsetRef.current -= dir * (0.004 + boost * 0.01) * (delta / 16.67);
    if (offsetRef.current <= -33.33) offsetRef.current += 33.33;
    if (offsetRef.current > 0) offsetRef.current -= 33.33;

    if (textPathRef.current) {
      textPathRef.current.setAttribute("startOffset", `${offsetRef.current.toFixed(2)}%`);
    }
  });

  const unit = COPY_UNITS[variant];
  const repeated = `${unit}${unit}${unit}${unit}${unit}${unit}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none opacity-[0.38] dark:opacity-[0.36]"
    >
      <svg
        viewBox="0 0 1200 1800"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full min-h-full block"
      >
        <defs>
          <path id={`${uid}-thread`} d={THREAD_RIBBON_PATH} />
        </defs>

        {/* Crisp Studio Ink Outer Border */}
        <path
          d={THREAD_RIBBON_PATH}
          fill="none"
          stroke="#111215"
          strokeOpacity="0.35"
          strokeWidth="50"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Thread Ribbon Band synced with active Atmosphere colour */}
        <path
          d={THREAD_RIBBON_PATH}
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="42"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-[stroke] duration-300"
        />

        {/* Continuous Uppercase Typography Inside the Thread Ribbon */}
        <text
          fill="var(--accent-on-primary)"
          fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="0.06em"
          dominantBaseline="central"
          className="transition-[fill] duration-300"
        >
          <textPath ref={textPathRef} href={`#${uid}-thread`} startOffset="0%">
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
};
