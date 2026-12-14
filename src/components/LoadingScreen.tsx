import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const duration = prefersReduced ? 700 : 2500;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-in-out cubic progress curve
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setIsReady(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleOpen = () => {
    setProgress(100);
    setIsReady(true);
    onComplete();
  };

  useEffect(() => {
    if (!isReady) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isReady, onComplete]);

  // Mascot glides along the bottom track from 14% to 82%
  const mascotLeftPct = 14 + (progress / 100) * 68;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={
        isReady
          ? "Spikey portfolio ready, click to open"
          : `Loading Spikey portfolio, ${progress} percent`
      }
      onClick={() => {
        if (isReady) handleOpen();
      }}
      initial={{ y: 0, opacity: 1 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`fixed inset-0 z-50 bg-studio-dots text-[#0F0F0F] flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-6 sm:py-8 overflow-hidden select-none ${
        isReady ? "cursor-pointer" : ""
      }`}
    >
      {/* Top Row: Brand mark & Skip/Open action */}
      <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4">
        <div className="font-display text-xl sm:text-2xl tracking-[-0.04em] text-[#0F0F0F] flex items-center gap-0.5 whitespace-nowrap">
          <span>spikey</span>
          <span className="font-normal text-lg">✳</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
          className="min-h-[40px] rounded-full border-2 border-[#0F0F0F] bg-white hover:bg-[#DDF35B] px-4 py-1.5 font-mono-ui text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F0F0F] shadow-[3px_3px_0_#0F0F0F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
        >
          {isReady ? "Open studio ↗" : "Skip intro ↗"}
        </button>
      </div>

      {/* Center: Expressive Typographic Ribbon Lockup */}
      <div className="w-full max-w-[960px] mx-auto my-auto flex flex-col items-center justify-center">
        <motion.svg
          viewBox="0 0 1160 430"
          className="w-full max-h-[52vh] h-auto overflow-visible"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <path id="curve-2026" d="M 52 340 Q 108 326, 162 296" />
            <path id="curve-designer" d="M 926 322 Q 1004 374, 1112 362" />
            <clipPath id="o-progress-clip">
              <rect
                x="698"
                y="222"
                width={Math.max(0, (progress / 100) * 184)}
                height="72"
                rx="18"
              />
            </clipPath>
          </defs>

          {/* Left sweeping ribbon connecting into P loop */}
          <motion.path
            d="M -140 364 Q -24 364, 56 340"
            fill="none"
            stroke="#0F0F0F"
            strokeWidth="7"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* 2026 label sitting cleanly inside the left ribbon break */}
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            fill="#FF4D9D"
            stroke="#0F0F0F"
            strokeWidth="1.2"
            paintOrder="stroke"
            fontFamily="'JetBrains Mono', monospace"
            fontWeight="800"
            fontSize="24"
            letterSpacing="0.04em"
          >
            <textPath href="#curve-2026" startOffset="50%" textAnchor="middle">
              2026
            </textPath>
          </motion.text>

          {/* Left ribbon continuation curling up into P's bowl */}
          <motion.path
            d="M 156 296 C 198 274, 218 242, 234 214 C 246 188, 212 176, 202 208 C 192 238, 224 264, 266 256"
            fill="none"
            stroke="#0F0F0F"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Tilted Hot-Pink WELCOME Sticker Card */}
          <motion.g
            initial={{ opacity: 0, y: 18, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -1.4 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "430px 124px" }}
          >
            {/* Hard tactile offset shadow */}
            <rect
              x="226"
              y="78"
              width="420"
              height="100"
              rx="22"
              fill="#0F0F0F"
            />
            {/* Main hot-pink capsule */}
            <rect
              x="220"
              y="72"
              width="420"
              height="100"
              rx="22"
              fill="#FF4D9D"
              stroke="#0F0F0F"
              strokeWidth="4.5"
            />
            {/* Right tactile acid-lime rounded cap */}
            <ellipse
              cx="638"
              cy="122"
              rx="26"
              ry="50"
              fill="#DDF35B"
              stroke="#0F0F0F"
              strokeWidth="4.5"
            />
            {/* WELCOME bold display typography */}
            <text
              x="418"
              y="144"
              textAnchor="middle"
              fill="#0F0F0F"
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="66"
              letterSpacing="-0.03em"
            >
              WELCOME
            </text>

            {/* Top-left 4-point sparkle star */}
            <motion.path
              d="M 220 42 L 228 64 L 250 72 L 228 80 L 220 102 L 212 80 L 190 72 L 212 64 Z"
              fill="#DDF35B"
              stroke="#0F0F0F"
              strokeWidth="3.5"
              strokeLinejoin="round"
              animate={{ rotate: [0, 8, -4, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "220px 72px" }}
            />
          </motion.g>

          {/* TO + Cursive M + Y */}
          <motion.g
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <text
              x="686"
              y="164"
              fill="#0F0F0F"
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="84"
              letterSpacing="-0.04em"
            >
              TO
            </text>

            <text
              x="906"
              y="164"
              fill="#0F0F0F"
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="84"
              letterSpacing="-0.04em"
            >
              Y
            </text>
          </motion.g>

          {/* Flowing cursive 'm' path sweeping down-right into GRAPHIC DESIGNER */}
          <motion.path
            d="M 806 160 C 806 90, 854 90, 854 156 C 854 90, 902 90, 902 158 C 902 224, 904 286, 932 318"
            fill="none"
            stroke="#0F0F0F"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* GRAPHIC DESIGNER curved text */}
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            fill="#6838FF"
            fontFamily="'JetBrains Mono', monospace"
            fontWeight="800"
            fontSize="16"
            letterSpacing="0.06em"
          >
            <textPath href="#curve-designer" startOffset="50%" textAnchor="middle">
              GRAPHIC DESIGNER
            </textPath>
          </motion.text>

          {/* Right ribbon exiting off-screen */}
          <motion.path
            d="M 1118 360 Q 1185 352, 1300 318"
            fill="none"
            stroke="#0F0F0F"
            strokeWidth="7"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Main PORTFOLIO row: PORTFOLI + Interactive [ :) ] Progress O Frame */}
          <motion.g
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <text
              x="682"
              y="294"
              textAnchor="end"
              fill="#0F0F0F"
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight="800"
              fontSize="94"
              letterSpacing="-0.03em"
            >
              PORTFOLI
            </text>

            {/* Final 'O' shaped as a wide tactile progress capsule with :) face */}
            <g>
              {/* Hard offset shadow */}
              <rect
                x="700"
                y="224"
                width="192"
                height="76"
                rx="22"
                fill="#0F0F0F"
              />
              {/* Paper interior */}
              <rect
                x="694"
                y="218"
                width="192"
                height="76"
                rx="22"
                fill="#FFFBF5"
                stroke="#0F0F0F"
                strokeWidth="4.5"
              />
              {/* Acid-lime live loading fill */}
              <rect
                x="698"
                y="222"
                width="184"
                height="68"
                rx="18"
                fill="#DDF35B"
                clipPath="url(#o-progress-clip)"
              />
              {/* Hot-pink top & bottom decorative frame bars matching reference */}
              <rect
                x="722"
                y="216"
                width="136"
                height="8"
                rx="4"
                fill="#FF4D9D"
                stroke="#0F0F0F"
                strokeWidth="2.5"
              />
              <rect
                x="722"
                y="288"
                width="136"
                height="8"
                rx="4"
                fill="#FF4D9D"
                stroke="#0F0F0F"
                strokeWidth="2.5"
              />

              {/* Cute :) smile face inside the O capsule */}
              <motion.g
                animate={
                  isReady
                    ? { scale: [1, 1.12, 1], rotate: [0, -6, 0] }
                    : { y: [0, -2, 0] }
                }
                transition={{
                  duration: isReady ? 1.6 : 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "844px 256px" }}
              >
                <circle cx="838" cy="251" r="2.6" fill="#0F0F0F" />
                <circle cx="852" cy="251" r="2.6" fill="#0F0F0F" />
                <path
                  d="M 835 260 Q 845 269, 855 260"
                  fill="none"
                  stroke="#0F0F0F"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.g>
            </g>
          </motion.g>
        </motion.svg>

        {/* Reserved Action Slot below lockup so layout never shifts */}
        <div className="mt-4 h-14 flex items-center justify-center">
          {isReady ? (
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[44px] inline-flex items-center gap-2.5 rounded-full border-2 border-[#0F0F0F] bg-[#DDF35B] hover:bg-[#FF4D9D] text-[#0F0F0F] px-7 py-2.5 font-mono-ui text-xs sm:text-sm font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#0F0F0F] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
            >
              <span>Click to open</span>
              <span aria-hidden="true">↗</span>
            </motion.button>
          ) : (
            <span className="font-mono-ui text-[11px] uppercase tracking-[0.14em] text-[#827C78]">
              Preparing portfolio…
            </span>
          )}
        </div>
      </div>

      {/* Bottom: Walking Sticker Mascot Track + Studio Footer Row */}
      <div className="max-w-[1280px] w-full mx-auto">
        <div className="relative h-20 flex items-end pb-3">
          {/* Walking Mascot synced to progress */}
          <div
            className="absolute bottom-2.5 -translate-x-1/2"
            style={{ left: `${mascotLeftPct}%` }}
          >
            <motion.svg
              width="72"
              height="76"
              viewBox="0 0 72 76"
              className="overflow-visible"
              animate={progress < 100 ? { y: [0, -3, 0] } : { y: 0 }}
              transition={{ duration: 0.38, repeat: progress < 100 ? Infinity : 0 }}
            >
              {/* Left arm pointing left */}
              <path
                d="M 16 32 C 8 32, 6 42, 13 44"
                fill="none"
                stroke="#0F0F0F"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Right arm gesturing up */}
              <motion.path
                d="M 52 28 C 60 28, 63 22, 65 18"
                fill="none"
                stroke="#0F0F0F"
                strokeWidth="3.2"
                strokeLinecap="round"
                animate={{ rotate: [0, -10, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "52px 28px" }}
              />
              <circle cx="66" cy="17" r="3" fill="#FFFBF5" stroke="#0F0F0F" strokeWidth="2" />

              {/* Left leg */}
              <motion.g
                animate={progress < 100 ? { rotate: [-18, 18, -18] } : { rotate: 0 }}
                transition={{ duration: 0.45, repeat: progress < 100 ? Infinity : 0 }}
                style={{ transformOrigin: "29px 50px" }}
              >
                <path d="M 29 50 L 24 66" stroke="#0F0F0F" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx="22" cy="68" rx="6" ry="3.6" fill="#FF4D9D" stroke="#0F0F0F" strokeWidth="2.2" />
              </motion.g>

              {/* Right leg */}
              <motion.g
                animate={progress < 100 ? { rotate: [18, -18, 18] } : { rotate: 0 }}
                transition={{ duration: 0.45, repeat: progress < 100 ? Infinity : 0 }}
                style={{ transformOrigin: "41px 50px" }}
              >
                <path d="M 41 50 L 46 66" stroke="#0F0F0F" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx="48" cy="68" rx="6" ry="3.6" fill="#FFFBF5" stroke="#0F0F0F" strokeWidth="2.2" />
              </motion.g>

              {/* Circular sticker body */}
              <circle cx="37" cy="31" r="20" fill="#0F0F0F" />
              <circle cx="35" cy="29" r="20" fill="#FF4D9D" stroke="#0F0F0F" strokeWidth="3" />
              {/* Cheerful eyes & smile */}
              <circle cx="30" cy="25" r="2.2" fill="#0F0F0F" />
              <circle cx="41" cy="25" r="2.2" fill="#0F0F0F" />
              <path
                d="M 29 33 Q 35.5 39, 42 33"
                fill="none"
                stroke="#0F0F0F"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </motion.svg>
          </div>
        </div>

        {/* Baseline & Footer Metadata */}
        <div className="relative flex items-center justify-between gap-4 pt-3 border-t-2 border-[#0F0F0F]/15 font-mono-ui text-xs sm:text-sm font-bold tracking-tight">
          <div
            className="absolute -top-[2px] left-0 right-0 h-[2px] bg-[#0F0F0F] origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />

          <span className="text-[#0F0F0F] whitespace-nowrap">[ SPIKEY STUDIO ]</span>

          <div className="flex items-center gap-3 text-[#0F0F0F] whitespace-nowrap">
            <span className="hidden sm:inline text-[#6E6767] font-medium">spikey.portfolio</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#6E6767]">
              ·
            </span>
            <span className="tabular-nums font-bold text-[#0F0F0F]">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
