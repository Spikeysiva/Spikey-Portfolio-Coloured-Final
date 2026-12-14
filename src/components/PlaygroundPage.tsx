import React, { useMemo, useRef, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import TechText from "./TechText";
import { FigJamPlaygroundCanvas } from "./FigJamPlaygroundCanvas";
import { DesignEyeGame } from "./DesignEyeGame";
import { FlowingCurveRibbon } from "./FlowingCurveRibbon";
import { playClick } from "../utils/sound";
import { ATMOSPHERES, AtmosphereTheme } from "../utils/theme";

interface PlaygroundPageProps {
  atmosphere?: AtmosphereTheme;
  onCollaborate: () => void;
}

const WORD_PRESETS = ["SPIKEY", "MOTION", "CREATE", "CHENNAI"];

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({
  atmosphere = ATMOSPHERES.solar,
  onCollaborate,
}) => {
  const [word, setWord] = useState("SPIKEY");
  const [customColors, setCustomColors] = useState<string[]>([]);
  const [textColor, setTextColor] = useState("#FAF8F4");
  const colorInputRef = useRef<HTMLInputElement>(null);

  const colors = useMemo(() => {
    const base = [
      "#FAF8F4",
      atmosphere.highlight.toUpperCase(),
      atmosphere.primary.toUpperCase(),
      "#A9E6FF",
      atmosphere.secondary.toUpperCase(),
    ];
    return Array.from(new Set([...base, ...customColors]));
  }, [atmosphere.highlight, atmosphere.primary, atmosphere.secondary, customColors]);

  const activeAccentColor =
    textColor.toUpperCase() === "#FAF8F4" ? atmosphere.highlight : textColor;
  const displayWord = word.trim() ? word : "SPIKEY";

  const handleAddColor = (hex: string) => {
    const normalized = hex.toUpperCase();
    setCustomColors((prev) => (prev.includes(normalized) ? prev : [...prev, normalized]));
    setTextColor(normalized);
  };

  return (
    <section className="relative w-full bg-studio-dots py-12 pb-24 overflow-x-clip">
      <FlowingCurveRibbon variant="playground" />
      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-10 pb-8 border-b border-[#111215]/12 dark:border-white/12">
          <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] flex items-center gap-2">
            <span aria-hidden="true">✳</span>
            <span>Playground</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#111215] dark:text-[#FAF8F4] mt-3 tracking-[-0.03em] leading-[0.98]">
            The messy{" "}
            <span className="inline-block bg-[var(--accent-highlight)] text-[#111215] px-3 py-0.5 rounded-xl border border-[#111215] transition-colors duration-300">
              middle.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#6E6767] dark:text-[#A4A8B4] mt-4 max-w-[54ch]">
            A sandbox of editable kinetic typography, an interactive Figma-style studio canvas,
            and a lightweight design eye game.
          </p>
        </div>

        {/* 00 / Interactive Editable Type Canvas */}
        <div className="rounded-3xl border-2 border-[#111215] dark:border-white/20 bg-[#111215] p-6 sm:p-8 shadow-[8px_8px_0_var(--accent-highlight)] mb-12 transition-shadow duration-300">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/12">
            <div>
              <div className="font-mono-ui text-xs text-[var(--accent-highlight)]">
                00 / INTERACTIVE TYPE CANVAS
              </div>
              <p className="text-xs text-white/65 mt-1">
                Type your own text, pick or add a colour, and drag letters to test spring physics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Editable Text Input */}
              <label className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 focus-within:border-[var(--accent-highlight)] px-3.5 py-1.5">
                <span className="font-mono-ui text-[10px] uppercase tracking-wider text-white/55">
                  Text
                </span>
                <input
                  type="text"
                  value={word}
                  maxLength={14}
                  placeholder="Type text..."
                  aria-label="Edit kinetic type canvas text"
                  onChange={(e) => setWord(e.target.value.toUpperCase())}
                  className="w-28 sm:w-32 bg-transparent font-mono-ui text-xs font-bold text-[#FAF8F4] placeholder:text-white/35 focus:outline-none"
                />
              </label>

              {/* Quick Presets */}
              <div className="flex flex-wrap items-center gap-1.5">
                {WORD_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      playClick();
                      setWord(preset);
                    }}
                    className={`px-3 py-1 rounded-full font-mono-ui text-xs border transition-colors cursor-pointer ${
                      word === preset
                        ? "bg-[var(--accent-highlight)] text-[#111215] border-[var(--accent-highlight)] font-bold"
                        : "bg-white/10 text-white/80 border-white/15 hover:bg-white/20"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {/* Colour Swatches + Add Colour Picker */}
              <div className="flex items-center gap-1.5 ml-1 pl-2 border-l border-white/15">
                {colors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Set text colour ${hex}`}
                    onClick={() => {
                      playClick();
                      setTextColor(hex);
                    }}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform ${
                      textColor.toUpperCase() === hex.toUpperCase()
                        ? "border-white scale-110"
                        : "border-white/20 hover:scale-105"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    colorInputRef.current?.click();
                  }}
                  title="Add custom colour"
                  aria-label="Add custom colour"
                  className="inline-flex items-center gap-1 h-6 px-2 rounded-full border border-dashed border-white/40 hover:border-[var(--accent-highlight)] text-[10px] font-mono-ui text-white/85 hover:text-[var(--accent-highlight)] cursor-pointer transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add</span>
                </button>
                <input
                  ref={colorInputRef}
                  type="color"
                  aria-label="Choose custom colour"
                  value={textColor}
                  onChange={(e) => handleAddColor(e.target.value)}
                  className="sr-only"
                />
              </div>
            </div>
          </div>

          <div
            onClick={() => playClick()}
            className="h-[155px] sm:h-[185px] w-full flex items-center mt-4"
          >
            <TechText
              text={displayWord}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight={800}
              fontSize={92}
              letterSpacing={0.02}
              color={textColor}
              accentColor={activeAccentColor}
              align="center"
              reach={145}
              softness={0.65}
              dashLength={5}
              dashGap={3}
              strokeWidth={1.6}
              lineStyle="dashed"
              reveal="letter"
              specks={18}
              selection={true}
              labels={true}
              draggable={true}
              bounce={0.48}
              sweep={true}
              speed={0.9}
              clickKick={true}
              intro="metrics"
              introDuration={1.1}
              guides={false}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* 01 / Interactive FigJam Studio Canvas */}
        <FigJamPlaygroundCanvas atmosphere={atmosphere} />

        {/* 02 / Lightweight Design Eye Mini-Game */}
        <DesignEyeGame />

        {/* CTA Banner */}
        <div className="mt-14 rounded-3xl border-2 border-[#111215] bg-[var(--accent-highlight)] p-8 flex flex-wrap items-center justify-between gap-6 shadow-[6px_6px_0_#111215] transition-colors duration-300">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-[#111215]">
              Want something custom built?
            </h2>
            <p className="text-sm text-[#111215]/80 mt-1">
              From interactive type experiments to full brand systems and launch reels.
            </p>
          </div>
          <button
            type="button"
            onClick={onCollaborate}
            className="inline-flex items-center gap-2 rounded-full bg-[#111215] text-[#FAF8F4] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
