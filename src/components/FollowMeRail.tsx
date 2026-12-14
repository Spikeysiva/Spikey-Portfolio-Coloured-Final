import React, { useState } from "react";
import { Check } from "lucide-react";
import { playClick, playHover } from "../utils/sound";

interface SocialItem {
  id: string;
  label: string;
  handle: string;
  renderIcon: () => React.ReactNode;
}

const FOLLOW_ITEMS: SocialItem[] = [
  {
    id: "facebook",
    label: "Facebook",
    handle: "spikey.studio",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3Z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@spikey.design",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="3.8" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/spikeystudio",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
        <path d="M6.8 8.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM5.2 9.8h3.1V19H5.2V9.8Zm5.1 0h3v1.3h.1c.4-.8 1.5-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8V19h-3.1v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V19h-3.1V9.8Z" />
      </svg>
    ),
  },
  {
    id: "behance",
    label: "Behance",
    handle: "be.net/spikeystudio",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M9.6 11.4c.9-.4 1.4-1.2 1.4-2.2 0-1.9-1.4-2.9-3.6-2.9H3v11.4h4.7c2.4 0 3.9-1.1 3.9-3.3 0-1.4-.7-2.5-2-3Zm-4.3-3h1.8c.9 0 1.5.4 1.5 1.2s-.6 1.2-1.5 1.2H5.3V8.4Zm2 7.2H5.3v-2.7h2.1c1.1 0 1.7.5 1.7 1.4 0 .9-.6 1.3-1.8 1.3ZM15.5 7.4h4.2V8.8h-4.2V7.4Zm2.2 2.4c-2.5 0-4.2 1.8-4.2 4.3 0 2.6 1.6 4.2 4.3 4.2 1.9 0 3.3-.9 3.8-2.4h-2c-.3.5-.9.8-1.7.8-1.2 0-2-.7-2.1-1.9h6c.1-.3.1-.6.1-.9 0-2.4-1.6-4.1-4.2-4.1Zm-1.9 3.3c.2-1 .9-1.7 1.9-1.7 1.1 0 1.8.7 1.9 1.7h-3.8Z" />
      </svg>
    ),
  },
];

export const FollowMeRail: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (item: SocialItem) => {
    playClick();
    try {
      await navigator.clipboard.writeText(item.handle);
    } catch {
      // Ignore clipboard failure in sandboxed contexts
    }
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === item.id ? null : curr));
    }, 1600);
  };

  return (
    <aside
      aria-label="Follow Spikey Studio on social channels"
      className="fixed left-3 xl:left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-4 select-none"
    >
      {/* Vertical "Follow me on:" label */}
      <span
        className="font-sans-ui text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap transition-colors duration-300"
        style={{
          writingMode: "vertical-rl",
          color: "var(--accent-primary)",
        }}
      >
        Follow me on:
      </span>

      {/* Slim vertical hairline divider */}
      <span
        aria-hidden="true"
        className="w-[1.5px] h-12 opacity-45 transition-colors duration-300"
        style={{ backgroundColor: "var(--accent-primary)" }}
      />

      {/* Rounded-square social icon stack */}
      <div className="flex flex-col items-center gap-2.5">
        {FOLLOW_ITEMS.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div key={item.id} className="relative group">
              <button
                type="button"
                onMouseEnter={() => playHover()}
                onClick={() => handleCopy(item)}
                aria-label={`${item.label}: copy ${item.handle}`}
                title={`${item.label} (${item.handle})`}
                className="w-7 h-7 rounded-[7px] flex items-center justify-center border border-[#111215]/15 dark:border-white/20 shadow-[2px_2px_0_rgba(17,18,21,0.18)] transition-all duration-150 hover:scale-110 hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "var(--accent-on-primary)",
                }}
              >
                {isCopied ? <Check className="w-3.5 h-3.5" /> : item.renderIcon()}
              </button>

              {/* Hover / Copied handle tooltip */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-9 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#111215] bg-[#111215] px-2.5 py-0.5 font-mono-ui text-[10px] font-semibold text-[#FAF8F4] shadow-md transition-opacity duration-150 ${
                  isCopied ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                {isCopied ? `Copied ${item.handle}` : item.handle}
              </span>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
