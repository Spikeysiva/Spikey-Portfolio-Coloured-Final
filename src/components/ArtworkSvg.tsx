import React from "react";
import { PortfolioProject } from "../data/portfolioData";

interface ArtworkSvgProps {
  type: PortfolioProject["artType"];
  accent?: string;
  transparent?: boolean;
}

export const ArtworkSvg: React.FC<ArtworkSvgProps> = ({
  type,
  accent = "#FF6B1A",
  transparent = false,
}) => {
  switch (type) {
    case "statue":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="art_statue" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#3B2330" stopOpacity={transparent ? 0.65 : 1} />
              <stop offset="100%" stopColor="#0D0F17" stopOpacity={transparent ? 0 : 1} />
            </radialGradient>
          </defs>
          {transparent ? (
            <circle cx="160" cy="110" r="118" fill="url(#art_statue)" />
          ) : (
            <rect width="320" height="240" fill="url(#art_statue)" />
          )}
          <circle cx="160" cy="95" r="46" fill="#9CA3AF" opacity="0.28" />
          <path d="M116 176 Q160 134 204 176 L218 240 L102 240 Z" fill="#6B7280" opacity="0.3" />
          <rect x="86" y="84" width="148" height="18" rx="3" transform="rotate(-7 160 93)" fill={accent} />
          <circle cx="258" cy="48" r="22" fill="none" stroke="#3B82F6" strokeWidth="1.5" opacity="0.45" />
        </svg>
      );

    case "waves":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#101524" />}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M-20 ${28 + i * 28} Q 95 ${6 + i * 24}, 165 ${56 + i * 24} T 340 ${38 + i * 28}`}
              fill="none"
              stroke={i === 3 ? accent : "rgba(255,255,255,0.18)"}
              strokeWidth={i === 3 ? "3.2" : "2"}
            />
          ))}
        </svg>
      );

    case "astronaut":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="art_astro" cx="52%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#4338CA" stopOpacity={transparent ? 0.55 : 1} />
              <stop offset="55%" stopColor="#1E1B4B" stopOpacity={transparent ? 0.25 : 1} />
              <stop offset="100%" stopColor="#090B12" stopOpacity={transparent ? 0 : 1} />
            </radialGradient>
          </defs>
          {transparent ? (
            <circle cx="160" cy="118" r="118" fill="url(#art_astro)" />
          ) : (
            <rect width="320" height="240" fill="url(#art_astro)" />
          )}
          <circle cx="160" cy="106" r="50" fill="#1E293B" stroke="#3B82F6" strokeWidth="2.5" />
          <ellipse cx="164" cy="106" rx="35" ry="28" fill="#0F172A" stroke={accent} strokeWidth="2.5" />
          <path d="M142 94 Q166 85 182 102" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <path d="M108 180 Q160 144 212 180 L228 240 L92 240 Z" fill="#1E293B" opacity="0.85" />
        </svg>
      );

    case "cube":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#0E1320" />}
          <polygon
            points="160,36 232,78 232,162 160,204 88,162 88,78"
            fill="rgba(59,130,246,0.14)"
            stroke="#3B82F6"
            strokeWidth="2"
          />
          <polyline points="88,78 160,120 232,78" fill="none" stroke={accent} strokeWidth="2.2" />
          <line x1="160" y1="120" x2="160" y2="204" stroke={accent} strokeWidth="2.2" />
        </svg>
      );

    case "collage":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#111420" />}
          <rect x="44" y="34" width="136" height="92" rx="12" fill="rgba(255,107,26,0.16)" stroke={accent} strokeWidth="1.8" />
          <rect x="136" y="96" width="140" height="104" rx="12" fill="rgba(59,130,246,0.16)" stroke="#3B82F6" strokeWidth="1.8" />
          <circle cx="112" cy="80" r="20" fill={accent} opacity="0.65" />
          <path d="M162 148 L194 128 L234 156 L256 138" fill="none" stroke="#F5F2EB" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "geo":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#0D101B" />}
          <polygon points="160,28 280,104 280,186 160,212 40,186 40,104" fill="none" stroke={accent} strokeWidth="2" opacity="0.65" />
          <polygon points="160,58 240,106 240,166 160,184 80,166 80,106" fill={accent} opacity="0.09" />
          <circle cx="160" cy="120" r="38" fill="none" stroke="#3B82F6" strokeWidth="1.8" opacity="0.65" />
          <circle cx="160" cy="120" r="14" fill={accent} opacity="0.35" />
        </svg>
      );

    case "circuit":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#0B0F1A" />}
          {[48, 96, 144, 192].map((y, idx) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="320"
              y2={y}
              stroke={idx % 2 === 0 ? accent : "#3B82F6"}
              strokeWidth="0.9"
              strokeDasharray="6 10"
              opacity="0.24"
            />
          ))}
          <path d="M56 96 L128 96 L192 144 L264 144" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.75" />
          <circle cx="128" cy="96" r="6" fill={accent} />
          <circle cx="192" cy="144" r="6" fill="#3B82F6" />
          <rect x="132" y="96" width="60" height="48" rx="6" fill="none" stroke="#3B82F6" strokeWidth="1.4" opacity="0.5" />
        </svg>
      );

    case "bloom":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#111020" />}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (Math.PI * deg) / 180;
            const cx = 160 + 68 * Math.cos(rad);
            const cy = 120 + 56 * Math.sin(rad);
            return (
              <ellipse
                key={deg}
                cx={cx}
                cy={cy}
                rx="26"
                ry="14"
                fill={accent}
                opacity="0.16"
                transform={`rotate(${deg} ${cx} ${cy})`}
              />
            );
          })}
          <circle cx="160" cy="120" r="22" fill={accent} opacity="0.35" />
          <circle cx="160" cy="120" r="9" fill="#F5F2EB" opacity="0.75" />
        </svg>
      );

    case "neon":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#0A0C14" />}
          <rect x="34" y="64" width="252" height="16" rx="4" transform="rotate(-5 160 72)" fill={accent} opacity="0.7" />
          <rect x="44" y="108" width="220" height="14" rx="4" fill="#3B82F6" opacity="0.5" />
          <rect x="64" y="148" width="180" height="12" rx="4" fill="#F5F2EB" opacity="0.22" />
        </svg>
      );

    case "reel":
      return (
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          {!transparent && <rect width="320" height="240" fill="#0D0F18" />}
          <rect x="0" y="0" width="320" height="22" fill={accent} opacity="0.75" />
          <rect x="0" y="218" width="320" height="22" fill={accent} opacity="0.75" />
          {Array.from({ length: 9 }).map((_, i) => (
            <React.Fragment key={i}>
              <rect x={i * 36 + 5} y="3" width="22" height="16" rx="2" fill={transparent ? "#0B0D12" : "#0D0F18"} />
              <rect x={i * 36 + 5} y="221" width="22" height="16" rx="2" fill={transparent ? "#0B0D12" : "#0D0F18"} />
            </React.Fragment>
          ))}
          <circle cx="160" cy="120" r="46" fill="none" stroke={accent} strokeWidth="2" opacity="0.45" />
          <polygon points="151,106 151,134 176,120" fill="#F5F2EB" opacity="0.88" />
        </svg>
      );
  }
};
