import React from "react";

interface ToolTileIconProps {
  slug: string;
  name: string;
  size: number;
  active?: boolean;
  accentColor?: string;
}

const ADOBE_LABELS: Record<string, string> = {
  "premiere-pro": "Pr",
  illustrator: "Ai",
  photoshop: "Ps",
  "after-effects": "Ae",
  lightroom: "Lr",
  behance: "Bē",
};

export const ToolTileIcon: React.FC<ToolTileIconProps> = ({
  slug,
  name,
  size,
  active = false,
  accentColor = "#FF8533",
}) => {
  const iconSize = Math.round(size * 0.56);
  const ink = active ? accentColor : "#E5E9F2";

  if (slug in ADOBE_LABELS) {
    return (
      <span
        className="font-sans-ui font-bold tracking-tight leading-none select-none pointer-events-none transition-colors duration-200"
        style={{
          fontSize: Math.round(size * 0.45),
          color: active ? accentColor : "#E5E9F2",
        }}
      >
        {ADOBE_LABELS[slug]}
      </span>
    );
  }

  if (slug === "coreldraw") {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        aria-label={name}
        className="pointer-events-none select-none"
      >
        <path
          d="M12 2.5C7.8 2.5 5 5.8 5 9.8c0 3.6 2.1 6.4 4.8 7.8l2.2 1.4 2.2-1.4c2.7-1.4 4.8-4.2 4.8-7.8 0-4-2.8-7.3-7-7.3Z"
          stroke={ink}
          strokeWidth="1.7"
        />
        <path d="M12 2.5v16.5M8.5 3.4c-1.1 3.4-1.2 9.2-.3 13.7M15.5 3.4c1.1 3.4 1.2 9.2.3 13.7" stroke={ink} strokeWidth="1.4" />
        <rect x="9.5" y="19.5" width="5" height="2.4" rx="0.8" fill={ink} />
      </svg>
    );
  }

  if (slug === "davinci-resolve") {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        aria-label={name}
        className="pointer-events-none select-none"
      >
        <circle cx="12" cy="12" r="9.2" stroke={ink} strokeWidth="1.6" />
        <ellipse cx="12" cy="7.3" rx="2.4" ry="3.1" fill={active ? "#38BDF8" : ink} />
        <ellipse cx="8" cy="14.3" rx="2.4" ry="3.1" transform="rotate(60 8 14.3)" fill={active ? "#4ADE80" : ink} />
        <ellipse cx="16" cy="14.3" rx="2.4" ry="3.1" transform="rotate(-60 16 14.3)" fill={active ? "#F87171" : ink} />
      </svg>
    );
  }

  if (slug === "react") {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        aria-label={name}
        className="pointer-events-none select-none"
      >
        <circle cx="16" cy="16" r="2.7" fill={ink} />
        <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke={ink} strokeWidth="1.7" />
        <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke={ink} strokeWidth="1.7" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke={ink} strokeWidth="1.7" transform="rotate(120 16 16)" />
      </svg>
    );
  }

  if (slug === "vercel") {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill={ink}
        aria-label={name}
        className="pointer-events-none select-none"
      >
        <polygon points="12,4 21,19.5 3,19.5" />
      </svg>
    );
  }

  if (slug === "docker") {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill={ink}
        aria-label={name}
        className="pointer-events-none select-none"
      >
        <rect x="6" y="8" width="2.4" height="2.4" rx="0.3" />
        <rect x="9.2" y="8" width="2.4" height="2.4" rx="0.3" />
        <rect x="12.4" y="8" width="2.4" height="2.4" rx="0.3" />
        <rect x="9.2" y="4.8" width="2.4" height="2.4" rx="0.3" />
        <rect x="12.4" y="4.8" width="2.4" height="2.4" rx="0.3" />
        <path d="M2.5 12.2h15.2c1.2 0 2.3-.5 3.1-1.3.4 1 .3 2.3-.4 3.4-1.3 2.1-3.8 3.7-7.7 3.7-5.7 0-9.7-2.6-10.2-5.8Z" />
      </svg>
    );
  }

  if (slug === "github") {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill={ink}
        aria-label={name}
        className="pointer-events-none select-none"
      >
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.71-.23.71-.5v-1.76c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.61 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10 10 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.51.1 2.78.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.9c0 .28.19.61.72.5A10.51 10.51 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
      </svg>
    );
  }

  return (
    <span className="text-xs font-bold font-mono-ui" style={{ color: ink }}>
      {name.slice(0, 2)}
    </span>
  );
};
