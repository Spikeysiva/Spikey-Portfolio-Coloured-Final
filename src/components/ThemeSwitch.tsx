import React, { useState } from "react";
import { motion } from "motion/react";
import { playToneSwitch } from "../utils/sound";

interface ThemeSwitchProps {
  themeMode: "light" | "dark";
  onToggle: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  size?: "sm" | "md";
  stopPropagation?: boolean;
}

export const ThemeSwitch: React.FC<ThemeSwitchProps> = ({
  themeMode,
  onToggle,
  size = "md",
  stopPropagation = false,
}) => {
  const isDark = themeMode === "dark";
  const [isPressed, setIsPressed] = useState(false);

  const dims =
    size === "sm"
      ? { trackW: 62, trackH: 32, knob: 24, pad: 4 }
      : { trackW: 72, trackH: 36, knob: 28, pad: 4 };

  const travelX = dims.trackW - dims.knob - dims.pad * 2;
  const pressWidth = dims.knob + 7;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      data-sound-custom="true"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      onClick={(e) => {
        if (stopPropagation) e.stopPropagation();
        playToneSwitch();
        onToggle(e);
      }}
      className={`relative inline-flex items-center rounded-full border-2 border-[#111215] dark:border-white/30 overflow-hidden cursor-pointer select-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-300 shadow-[2px_2px_0_#111215] dark:shadow-[2px_2px_0_var(--accent-highlight)] ${
        isDark ? "bg-[#121629]" : "bg-[#A9E6FF]"
      }`}
      style={{ width: dims.trackW, height: dims.trackH }}
    >
      {/* Night Stars (visible in Dark mode on the left side) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 40 24"
        className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-5"
        animate={{
          opacity: isDark ? 1 : 0,
          y: isDark ? 0 : 4,
          scale: isDark ? 1 : 0.7,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M 10 4 L 11.4 8 L 15.5 9.4 L 11.4 10.8 L 10 15 L 8.6 10.8 L 4.5 9.4 L 8.6 8 Z"
          fill="var(--accent-highlight)"
        />
        <circle cx="22" cy="6.5" r="1.4" fill="#FAF8F4" opacity="0.9" />
        <circle cx="19" cy="17.5" r="1.2" fill="#A9E6FF" opacity="0.85" />
      </motion.svg>

      {/* Day Cloud Silhouette (visible in Light mode on the right side) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 40 24"
        className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-5"
        animate={{
          opacity: isDark ? 0 : 1,
          y: isDark ? -4 : 0,
          scale: isDark ? 0.7 : 1,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M 10 18 L 29 18 C 32 18 34 15.8 34 13.3 C 34 11 32.2 9.2 30 9 C 29.1 6.2 26.5 4.4 23.4 4.4 C 19.7 4.4 16.8 7.2 16.5 10.7 C 13.7 10.9 11.5 13 11.5 15.6 C 11.5 16.5 11.8 17.3 12.2 18 Z"
          fill="#FFFDF7"
          stroke="#111215"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Bouncy Squeezing Celestial Knob */}
      <motion.span
        aria-hidden="true"
        animate={{
          x: isDark
            ? isPressed
              ? travelX - (pressWidth - dims.knob)
              : travelX
            : 0,
          width: isPressed ? pressWidth : dims.knob,
          backgroundColor: isDark ? "var(--accent-highlight)" : "var(--accent-primary)",
        }}
        transition={{
          type: "spring",
          stiffness: 480,
          damping: 22,
          mass: 0.75,
        }}
        style={{
          left: dims.pad,
          height: dims.knob,
        }}
        className="relative z-10 rounded-full border-[1.8px] border-[#111215] flex items-center justify-center shadow-[0_2px_6px_rgba(17,18,21,0.28)]"
      >
        {/* Morphing Sun Rays <-> Moon Craters */}
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4 overflow-visible"
          animate={{ rotate: isDark ? 360 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {isDark ? (
            <g>
              {/* Crescent / Cratered Studio Moon */}
              <path
                d="M 15.5 15.2 A 6.2 6.2 0 0 1 8.8 6.4 A 6.4 6.4 0 1 0 17.6 14.5 A 6.2 6.2 0 0 1 15.5 15.2 Z"
                fill="#111215"
              />
              <circle cx="15.8" cy="8.2" r="1.2" fill="#111215" opacity="0.55" />
            </g>
          ) : (
            <g>
              {/* Radiant Studio Sun */}
              <circle cx="12" cy="12" r="4.2" fill="var(--accent-on-primary)" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="12"
                  y1="3.4"
                  x2="12"
                  y2="5.4"
                  stroke="var(--accent-on-primary)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  transform={`rotate(${deg} 12 12)`}
                />
              ))}
            </g>
          )}
        </motion.svg>
      </motion.span>
    </button>
  );
};
