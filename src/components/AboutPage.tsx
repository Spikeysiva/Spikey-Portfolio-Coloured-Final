import React from "react";
import { ArrowRight, MapPin } from "lucide-react";
import {
  ABOUT_SERVICES,
  STUDIO_PRINCIPLES,
  STUDIO_TIMELINE,
  STUDIO_TOOLKIT,
} from "../data/portfolioData";
import { FlowingCurveRibbon } from "./FlowingCurveRibbon";
import { playHover } from "../utils/sound";

interface AboutPageProps {
  onViewProjects: () => void;
  onCollaborate: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onViewProjects,
  onCollaborate,
}) => {
  return (
    <div className="relative w-full bg-studio-dots overflow-x-clip">
      <FlowingCurveRibbon variant="about" />

      {/* Top Editorial Bio Split */}
      <section className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 border-b border-[#111215]/10 dark:border-white/12">
        <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] flex items-center gap-2">
          <span aria-hidden="true">✳</span>
          <span>About Me · Studio &amp; Craft</span>
        </p>

        <h1 className="font-display text-4xl sm:text-6xl text-[#111215] dark:text-[#FAF8F4] mt-3 tracking-[-0.03em] leading-[0.98] text-balance">
          A little more{" "}
          <span className="inline-block bg-[var(--accent-highlight)] text-[#111215] px-3 py-0.5 rounded-xl border border-[#111215] transition-colors duration-300">
            about me.
          </span>
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6E6767] dark:text-[#A4A8B4] font-mono-ui mt-5 pb-8 border-b border-[#111215]/12 dark:border-white/12">
          <span className="inline-flex items-center gap-1.5 text-[#111215] dark:text-[#FAF8F4]">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            Chennai, India · Worldwide Remote
          </span>
          <span aria-hidden="true">·</span>
          <span>Available for Q1/Q2 Projects</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              onMouseEnter={() => playHover()}
              className="w-full max-w-[340px] h-[390px] rounded-3xl border-2 border-[#111215] dark:border-white/25 bg-[#111215] shadow-[8px_8px_0_var(--accent-primary)] pt-6 px-4 overflow-hidden flex items-end justify-center transition-shadow duration-300"
            >
              <img
                src="/assets/spikey-portrait.png"
                alt="Spikey portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full max-w-full max-h-full object-contain object-bottom"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono-ui text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              ✳ WHAT DRIVES ME
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] mt-2 tracking-tight">
              Make it meaningful. Make it feel human.
            </h2>

            <p className="text-[15px] sm:text-base text-[#6E6767] dark:text-[#B4B9C6] leading-[1.7] mt-4">
              I&apos;m Spikey—a graphic designer and creative technologist based in Chennai. Over
              the past five years, I&apos;ve partnered with founders, music collectives, and
              product teams across brand identity, kinetic motion, packaging design, and React
              frontend architecture.
            </p>
            <p className="text-[15px] sm:text-base text-[#6E6767] dark:text-[#B4B9C6] leading-[1.7] mt-4">
              Every project begins with sharp clarity on what needs to be felt and communicated,
              and ends with production-ready deliverables—whether that&apos;s print-calibrated CMYK
              dielines, 4K After Effects renders, or responsive web interfaces.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#111215]/10 dark:border-white/12">
              <div>
                <div className="font-display text-3xl text-[#111215] dark:text-[#FAF8F4] tabular-nums">
                  5+
                </div>
                <div className="text-xs text-[#6E6767] dark:text-[#A4A8B4] mt-0.5">Years craft</div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#111215] dark:text-[#FAF8F4] tabular-nums">
                  80+
                </div>
                <div className="text-xs text-[#6E6767] dark:text-[#A4A8B4] mt-0.5">
                  Projects shipped
                </div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#111215] dark:text-[#FAF8F4] tabular-nums">
                  11
                </div>
                <div className="text-xs text-[#6E6767] dark:text-[#A4A8B4] mt-0.5">Disciplines</div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#111215] dark:text-[#FAF8F4] tabular-nums">
                  24h
                </div>
                <div className="text-xs text-[#6E6767] dark:text-[#A4A8B4] mt-0.5">Reply window</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <button
                type="button"
                onClick={onCollaborate}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-highlight)] hover:bg-[#111215] dark:hover:bg-[#FFFDF7] text-[#111215] hover:text-[#FAF8F4] dark:hover:text-[#111215] border border-[#111215] font-bold text-sm px-6 py-3 transition-colors cursor-pointer"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex items-center rounded-full border border-[#111215]/25 dark:border-white/20 hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] bg-white dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] text-sm font-semibold px-6 py-3 transition-colors cursor-pointer"
              >
                Browse Archive
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="relative z-10 w-full bg-[color-mix(in_srgb,var(--accent-soft)_78%,transparent)] dark:bg-[#161822]/80 backdrop-blur-[1px] border-b border-[#111215]/10 dark:border-white/12 py-16 transition-colors duration-200">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
            ✳ EXPERIENCE
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#111215] dark:text-[#FAF8F4] tracking-[-0.03em] mt-2">
            My path in design.
          </h2>

          <div className="mt-8 divide-y divide-[#111215]/12 dark:divide-white/12 border-t border-b border-[#111215]/12 dark:border-white/12">
            {STUDIO_TIMELINE.map((item) => (
              <div
                key={item.num}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-3 flex items-baseline gap-3 font-mono-ui text-xs">
                  <span className="font-bold text-[var(--accent-primary)] tabular-nums">{item.num}</span>
                  <span className="text-[#6E6767] dark:text-[#A4A8B4]">{item.period}</span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-xl text-[#111215] dark:text-[#FAF8F4]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#6E6767] dark:text-[#B4B9C6] leading-relaxed mt-2 max-w-[65ch]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles & Core Capabilities */}
      <section className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-b border-[#111215]/10 dark:border-white/12">
        <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
          ✳ PRINCIPLES
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-[#111215] dark:text-[#FAF8F4] tracking-[-0.03em] mt-2 mb-8">
          What guides my work.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STUDIO_PRINCIPLES.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl border-2 border-[#111215] dark:border-white/20 bg-white dark:bg-[#171A23] p-6 shadow-[4px_4px_0_#111215] dark:shadow-[4px_4px_0_var(--accent-highlight)] transition-shadow duration-300"
            >
              <div className="flex items-center justify-between font-mono-ui text-xs text-[#6E6767] dark:text-[#A4A8B4]">
                <span className="tabular-nums font-bold text-[#111215] dark:text-[#FAF8F4]">
                  {p.num}
                </span>
                <span className="text-base text-[var(--accent-primary)]" aria-hidden="true">
                  {p.symbol}
                </span>
              </div>
              <h3 className="font-display text-lg text-[#111215] dark:text-[#FAF8F4] mt-4">
                {p.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6767] dark:text-[#A4A8B4] leading-relaxed mt-2">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] tracking-tight mt-14 mb-6">
          Core Capabilities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {ABOUT_SERVICES.map((srv) => (
            <div
              key={srv.num}
              onMouseEnter={() => playHover()}
              className="rounded-2xl border border-[#111215]/15 dark:border-white/15 hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] bg-white dark:bg-[#171A23] p-6 transition-colors"
            >
              <div className="font-mono-ui text-xs text-[var(--accent-primary)] font-bold tabular-nums">
                {srv.num}. {srv.tag}
              </div>
              <h3 className="font-display text-xl text-[#111215] dark:text-[#FAF8F4] mt-1.5">
                {srv.title}
              </h3>
              <p className="text-sm text-[#6E6767] dark:text-[#A4A8B4] leading-relaxed mt-2">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Toolkit */}
      <section className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <h2 className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] tracking-tight mb-6">
          Creative &amp; Code Stack
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STUDIO_TOOLKIT.map((tool) => (
            <div
              key={tool.name}
              onMouseEnter={() => playHover()}
              className="rounded-2xl border border-[#111215]/15 dark:border-white/15 hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] bg-white dark:bg-[#171A23] px-4 py-3.5 flex items-center gap-3 transition-colors"
            >
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center font-mono-ui text-xs font-bold shrink-0 border border-[#111215]"
                style={{
                  backgroundColor: tool.bg,
                  color: tool.accent,
                }}
              >
                {tool.abbr}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#111215] dark:text-[#FAF8F4] truncate">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
