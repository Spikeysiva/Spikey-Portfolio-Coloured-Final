import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import TechText from "./TechText";
import { ArtworkSvg } from "./ArtworkSvg";
import { PortfolioProject } from "../data/portfolioData";
import { playClick } from "../utils/sound";

interface PlaygroundPageProps {
  onCollaborate: () => void;
}

const WORD_PRESETS = ["SPIKEY", "MOTION", "CREATE", "CHENNAI"];
const ACCENTS = ["#C8F542", "#FF4820", "#A9E6FF", "#1D4ED8"];

const STUDIES: { num: string; title: string; artType: PortfolioProject["artType"]; accent: string; note: string }[] = [
  { num: "01", title: "Happy accidents", artType: "waves", accent: "#C8F542", note: "Audio-reactive spline distortion" },
  { num: "02", title: "Botanical ink", artType: "bloom", accent: "#FF4820", note: "Symmetrical radial petal grid" },
  { num: "03", title: "A little spark", artType: "circuit", accent: "#A9E6FF", note: "Vector node trace language" },
  { num: "04", title: "Soft geometry", artType: "cube", accent: "#C8F542", note: "Isometric dieline projection" },
  { num: "05", title: "Shape language", artType: "geo", accent: "#FF4820", note: "Golden-ratio emblem mesh" },
  { num: "06", title: "More color, please", artType: "neon", accent: "#1D4ED8", note: "Kinetic ribbon motion bars" },
];

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({ onCollaborate }) => {
  const [word, setWord] = useState("SPIKEY");
  const [accent, setAccent] = useState("#C8F542");

  return (
    <section className="w-full bg-studio-dots py-12 pb-24">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-10 pb-8 border-b border-[#111215]/12 dark:border-white/12">
          <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[#FF4820] flex items-center gap-2">
            <span aria-hidden="true">✳</span>
            <span>Playground</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#111215] dark:text-[#FAF8F4] mt-3 tracking-[-0.03em] leading-[0.98]">
            The messy{" "}
            <span className="inline-block bg-[#A9E6FF] text-[#111215] px-3 py-0.5 rounded-xl border border-[#111215]">
              middle.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#6E6767] dark:text-[#A4A8B4] mt-4 max-w-[54ch]">
            A collection of interactive type toys, geometric studies, and small visual
            experiments. No brief, no big agenda—just making things.
          </p>
        </div>

        {/* Interactive TechText Type Sandbox */}
        <div className="rounded-3xl border-2 border-[#111215] bg-[#111215] p-6 sm:p-8 shadow-[8px_8px_0_#C8F542] mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/12">
            <div>
              <div className="font-mono-ui text-xs text-[#C8F542]">
                00 / INTERACTIVE TYPE CANVAS
              </div>
              <p className="text-xs text-white/65 mt-1">
                Hover, click, or drag the letters below to inspect metrics and spring physics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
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
                      ? "bg-[#C8F542] text-[#111215] border-[#C8F542] font-bold"
                      : "bg-white/10 text-white/80 border-white/15 hover:bg-white/20"
                  }`}
                >
                  {preset}
                </button>
              ))}

              <div className="flex items-center gap-1.5 ml-2">
                {ACCENTS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Set highlight color ${hex}`}
                    onClick={() => setAccent(hex)}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                      accent === hex ? "border-white scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            onClick={() => playClick()}
            className="h-[150px] sm:h-[180px] w-full flex items-center mt-4"
          >
            <TechText
              key={`${word}-${accent}`}
              text={word}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              fontWeight={800}
              fontSize={92}
              letterSpacing={0.02}
              color="#FAF8F4"
              accentColor={accent}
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
              introDuration={1.4}
              guides={false}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* 01–06 Visual Studies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STUDIES.map((study) => (
            <div
              key={study.num}
              className="rounded-3xl border-2 border-[#111215] dark:border-white/20 bg-white dark:bg-[#171A23] overflow-hidden shadow-[5px_5px_0_#111215] dark:shadow-[5px_5px_0_rgba(200,245,66,0.28)]"
            >
              <div className="h-52 bg-[#111215] border-b-2 border-[#111215] dark:border-white/15">
                <ArtworkSvg type={study.artType} accent={study.accent} />
              </div>
              <div className="p-5">
                <div className="font-mono-ui text-xs text-[#6E6767] dark:text-[#A4A8B4]">
                  <span className="font-bold text-[#FF4820] tabular-nums">{study.num}</span> /{" "}
                  {study.title}
                </div>
                <p className="text-sm text-[#111215] dark:text-[#FAF8F4] font-medium mt-1.5">
                  {study.note}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 rounded-3xl border-2 border-[#111215] bg-[#C8F542] p-8 flex flex-wrap items-center justify-between gap-6 shadow-[6px_6px_0_#111215]">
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
            className="inline-flex items-center gap-2 rounded-full bg-[#111215] text-[#FAF8F4] hover:bg-[#FF4820] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
