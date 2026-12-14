import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Crosshair, Palette, RotateCcw } from "lucide-react";
import { playClick, playHover } from "../utils/sound";

type GameMode = "align" | "color";

interface ColorRound {
  targetHex: string;
  options: string[];
  correctIdx: number;
}

const STORAGE_BEST_KEY = "spikey-design-eye-best";

function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function createColorRound(streak: number): ColorRound {
  const baseH = Math.floor(Math.random() * 360);
  const baseS = 62 + Math.floor(Math.random() * 28);
  const baseL = 44 + Math.floor(Math.random() * 22);
  const delta = Math.max(4, 16 - streak * 2);

  const targetHex = hslToHex(baseH, baseS, baseL);
  const decoys = [
    hslToHex((baseH + delta) % 360, baseS, baseL),
    hslToHex((baseH - delta + 360) % 360, baseS, Math.min(78, baseL + Math.round(delta * 0.5))),
    hslToHex(baseH, Math.max(25, baseS - delta * 1.4), Math.max(24, baseL - Math.round(delta * 0.6))),
  ];

  const correctIdx = Math.floor(Math.random() * 4);
  const options = [...decoys];
  options.splice(correctIdx, 0, targetHex);
  return { targetHex, options, correctIdx };
}

function randomAlignOffset(): { x: number; y: number } {
  const pick = () => {
    const mag = 12 + Math.floor(Math.random() * 24);
    return Math.random() > 0.5 ? mag : -mag;
  };
  return { x: pick(), y: pick() };
}

export const DesignEyeGame: React.FC = () => {
  const [mode, setMode] = useState<GameMode>("align");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_BEST_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  // Alignment mode state
  const [offset, setOffset] = useState<{ x: number; y: number }>(() => randomAlignOffset());
  const [alignResult, setAlignResult] = useState<{
    accuracy: number;
    dist: number;
    label: string;
  } | null>(null);
  const [draggingAlign, setDraggingAlign] = useState(false);
  const dragOriginRef = useRef<{
    clientX: number;
    clientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  // Color mode state
  const [colorRound, setColorRound] = useState<ColorRound>(() => createColorRound(0));
  const [pickedColorIdx, setPickedColorIdx] = useState<number | null>(null);

  const updateBest = useCallback((nextScore: number) => {
    setBestScore((prev) => {
      const updated = Math.max(prev, nextScore);
      try {
        window.localStorage.setItem(STORAGE_BEST_KEY, String(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  }, []);

  const nudge = (dx: number, dy: number) => {
    if (alignResult) return;
    playClick();
    setOffset((prev) => ({
      x: Math.max(-44, Math.min(44, prev.x + dx)),
      y: Math.max(-44, Math.min(44, prev.y + dy)),
    }));
  };

  const lockAlignment = () => {
    if (alignResult) return;
    playClick();
    const dist = Math.round(Math.hypot(offset.x, offset.y));
    const accuracy = Math.max(0, Math.round(100 - dist * 2.2));
    const label =
      dist <= 2
        ? "Pixel Perfect!"
        : dist <= 6
          ? "Sharp Designer Eye!"
          : dist <= 12
            ? "Close — Watch the edges"
            : "Needs a grid check!";
    setAlignResult({ accuracy, dist, label });

    if (dist <= 6) {
      const pts = dist <= 2 ? 150 : 90;
      const nextScore = score + pts;
      setScore(nextScore);
      setStreak((s) => s + 1);
      updateBest(nextScore);
    } else {
      setStreak(0);
    }
  };

  const nextAlignRound = () => {
    playClick();
    setOffset(randomAlignOffset());
    setAlignResult(null);
  };

  const handlePickColor = (idx: number) => {
    if (pickedColorIdx !== null) return;
    playClick();
    setPickedColorIdx(idx);
    if (idx === colorRound.correctIdx) {
      const nextStreak = streak + 1;
      const nextScore = score + 100 + streak * 25;
      setStreak(nextStreak);
      setScore(nextScore);
      updateBest(nextScore);
    } else {
      setStreak(0);
    }
  };

  const nextColorRound = () => {
    playClick();
    setPickedColorIdx(null);
    setColorRound(createColorRound(streak));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (mode !== "align" || alignResult) return;
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        nudge(-2, 0);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nudge(2, 0);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        nudge(0, -2);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        nudge(0, 2);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, alignResult]);

  return (
    <div className="rounded-3xl border-2 border-[#111215] dark:border-white/20 bg-[#FFFDF7] dark:bg-[#14161D] p-6 sm:p-8 shadow-[8px_8px_0_var(--accent-primary)] transition-shadow duration-300 mb-12">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#111215]/10 dark:border-white/10">
        <div>
          <div className="font-mono-ui text-xs text-[var(--accent-primary)] font-bold flex items-center gap-2">
            <span aria-hidden="true">✳</span>
            <span>02 / STUDIO EYE — DESIGN MINI-GAME</span>
          </div>
          <p className="text-xs sm:text-sm text-[#5A5D66] dark:text-[#A4A8B4] mt-1">
            Test your designer eye with two lightweight drills: optical centering and swatch matching.
          </p>
        </div>

        {/* Mode Switcher + Live Score */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-full border border-[#111215]/15 dark:border-white/15 p-1 bg-[#FAF8F4] dark:bg-[#1B1E28]">
            <button
              type="button"
              onClick={() => {
                playClick();
                setMode("align");
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-ui text-[11px] font-bold transition-colors cursor-pointer ${
                mode === "align"
                  ? "bg-[#111215] dark:bg-[var(--accent-highlight)] text-white dark:text-[#111215]"
                  : "text-[#5A5D66] dark:text-[#A4A8B4] hover:text-[#111215] dark:hover:text-white"
              }`}
            >
              <Crosshair className="w-3 h-3" />
              <span>Align</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                setMode("color");
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-ui text-[11px] font-bold transition-colors cursor-pointer ${
                mode === "color"
                  ? "bg-[#111215] dark:bg-[var(--accent-highlight)] text-white dark:text-[#111215]"
                  : "text-[#5A5D66] dark:text-[#A4A8B4] hover:text-[#111215] dark:hover:text-white"
              }`}
            >
              <Palette className="w-3 h-3" />
              <span>Color</span>
            </button>
          </div>

          <div className="flex items-center gap-3 font-mono-ui text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F4] dark:bg-[#1B1E28] border border-[#111215]/12 dark:border-white/12 text-[#111215] dark:text-[#FAF8F4] tabular-nums">
              SCORE <strong className="text-[var(--accent-highlight)] bg-[#111215] px-1.5 py-0.5 rounded ml-1">{score}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F4] dark:bg-[#1B1E28] border border-[#111215]/12 dark:border-white/12 text-[#5A5D66] dark:text-[#A4A8B4] tabular-nums">
              BEST <strong className="text-[var(--accent-primary)] ml-1">{bestScore}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Game Body */}
      {mode === "align" ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Interactive Artboard Box */}
          <div className="md:col-span-7">
            <div
              onPointerDown={(e) => {
                if (alignResult) return;
                setDraggingAlign(true);
                dragOriginRef.current = {
                  clientX: e.clientX,
                  clientY: e.clientY,
                  origX: offset.x,
                  origY: offset.y,
                };
                e.currentTarget.setPointerCapture?.(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!draggingAlign || alignResult || !dragOriginRef.current) return;
                const { clientX, clientY, origX, origY } = dragOriginRef.current;
                setOffset({
                  x: Math.max(-44, Math.min(44, origX + (e.clientX - clientX))),
                  y: Math.max(-44, Math.min(44, origY + (e.clientY - clientY))),
                });
              }}
              onPointerUp={() => {
                setDraggingAlign(false);
                dragOriginRef.current = null;
              }}
              onPointerCancel={() => {
                setDraggingAlign(false);
                dragOriginRef.current = null;
              }}
              className="relative h-[220px] rounded-2xl border-2 border-[#111215]/20 dark:border-white/15 bg-artboard-grid flex items-center justify-center overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing"
            >
              {/* True center crosshair shown after locking in */}
              {alignResult && (
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-full h-px bg-[var(--accent-primary)]/50" />
                  <div className="h-full w-px bg-[var(--accent-primary)]/50 absolute" />
                  <div className="w-4 h-4 rounded-full border-2 border-[var(--accent-primary)] absolute" />
                </div>
              )}

              {/* Draggable Target Studio Badge */}
              <div
                style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
                className="w-24 h-24 rounded-2xl border-2 border-[#111215] bg-[var(--accent-highlight)] text-[#111215] shadow-[4px_4px_0_#111215] flex flex-col items-center justify-center pointer-events-none"
              >
                <span className="font-display text-2xl leading-none">S✦</span>
                <span className="font-mono-ui text-[9px] font-bold uppercase tracking-widest mt-1">
                  CENTER ME
                </span>
              </div>

              <span className="absolute bottom-2.5 left-3 font-mono-ui text-[10px] text-[#5A5D66] dark:text-[#A4A8B4]">
                Drag badge or use arrows to align
              </span>
            </div>
          </div>

          {/* Nudge Controls & Result */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start gap-4">
            <div className="grid grid-cols-3 gap-1.5 w-36">
              <div />
              <button
                type="button"
                aria-label="Nudge up"
                onClick={() => nudge(0, -2)}
                disabled={!!alignResult}
                className="h-10 rounded-xl border border-[#111215]/15 dark:border-white/15 bg-[#FAF8F4] dark:bg-[#1B1E28] hover:bg-[var(--accent-highlight)] hover:text-[#111215] flex items-center justify-center cursor-pointer disabled:opacity-40"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <div />
              <button
                type="button"
                aria-label="Nudge left"
                onClick={() => nudge(-2, 0)}
                disabled={!!alignResult}
                className="h-10 rounded-xl border border-[#111215]/15 dark:border-white/15 bg-[#FAF8F4] dark:bg-[#1B1E28] hover:bg-[var(--accent-highlight)] hover:text-[#111215] flex items-center justify-center cursor-pointer disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Nudge down"
                onClick={() => nudge(0, 2)}
                disabled={!!alignResult}
                className="h-10 rounded-xl border border-[#111215]/15 dark:border-white/15 bg-[#FAF8F4] dark:bg-[#1B1E28] hover:bg-[var(--accent-highlight)] hover:text-[#111215] flex items-center justify-center cursor-pointer disabled:opacity-40"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Nudge right"
                onClick={() => nudge(2, 0)}
                disabled={!!alignResult}
                className="h-10 rounded-xl border border-[#111215]/15 dark:border-white/15 bg-[#FAF8F4] dark:bg-[#1B1E28] hover:bg-[var(--accent-highlight)] hover:text-[#111215] flex items-center justify-center cursor-pointer disabled:opacity-40"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {!alignResult ? (
              <button
                type="button"
                onClick={lockAlignment}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[var(--accent-primary)] hover:opacity-90 text-[var(--accent-on-primary)] font-semibold text-xs sm:text-sm cursor-pointer transition-opacity"
              >
                Lock in center
              </button>
            ) : (
              <div className="w-full rounded-2xl border border-[#111215]/15 dark:border-white/15 bg-[#FAF8F4] dark:bg-[#1B1E28] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg text-[#111215] dark:text-[#FAF8F4]">
                    {alignResult.accuracy}% · {alignResult.label}
                  </span>
                  <span className="font-mono-ui text-xs text-[var(--accent-primary)] font-bold">
                    {alignResult.dist}px off
                  </span>
                </div>
                <button
                  type="button"
                  onClick={nextAlignRound}
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#111215] dark:bg-[var(--accent-highlight)] text-white dark:text-[#111215] font-mono-ui text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Next round</span>
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Color Eye Mode */
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl border-2 border-[#111215]/15 dark:border-white/15 bg-[#FAF8F4] dark:bg-[#1B1E28] p-6">
            <span className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#5A5D66] dark:text-[#A4A8B4] mb-3">
              TARGET SWATCH · STREAK {streak}
            </span>
            <div
              className="w-28 h-28 rounded-2xl border-2 border-[#111215] dark:border-white/30 shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_rgba(255,255,255,0.18)]"
              style={{ backgroundColor: colorRound.targetHex }}
            />
            <span className="font-mono-ui text-xs font-bold text-[#111215] dark:text-[#FAF8F4] mt-3">
              {pickedColorIdx !== null ? colorRound.targetHex : "MATCH THIS HUE"}
            </span>
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-2 gap-3">
              {colorRound.options.map((hex, idx) => {
                const isRevealed = pickedColorIdx !== null;
                const isCorrect = idx === colorRound.correctIdx;
                const isPicked = idx === pickedColorIdx;
                return (
                  <button
                    key={`${hex}-${idx}`}
                    type="button"
                    onMouseEnter={() => playHover()}
                    onClick={() => handlePickColor(idx)}
                    disabled={isRevealed}
                    className={`group relative h-24 rounded-2xl border-2 transition-all cursor-pointer flex items-end justify-between p-3 ${
                      isRevealed && isCorrect
                        ? "border-[var(--accent-highlight)] ring-2 ring-[var(--accent-highlight)]"
                        : isRevealed && isPicked
                          ? "border-[var(--accent-primary)] opacity-75"
                          : "border-[#111215]/20 dark:border-white/20 hover:scale-[1.02]"
                    }`}
                    style={{ backgroundColor: hex }}
                  >
                    <span className="rounded-md bg-[#111215]/80 text-white font-mono-ui text-[10px] font-bold px-2 py-0.5">
                      {isRevealed ? hex : `SWATCH 0${idx + 1}`}
                    </span>
                    {isRevealed && isCorrect && (
                      <span
                        className="rounded-md font-mono-ui text-[10px] font-bold px-2 py-0.5"
                        style={{ backgroundColor: "var(--accent-highlight)", color: "#111215" }}
                      >
                        MATCH
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {pickedColorIdx !== null && (
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono-ui text-xs font-bold text-[#111215] dark:text-[#FAF8F4]">
                  {pickedColorIdx === colorRound.correctIdx
                    ? "Exact match! +100 pts"
                    : "Not quite — spot the subtle shift!"}
                </span>
                <button
                  type="button"
                  onClick={nextColorRound}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#111215] dark:bg-[var(--accent-highlight)] text-white dark:text-[#111215] font-mono-ui text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Next swatch</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
