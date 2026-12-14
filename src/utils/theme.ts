export type AtmosphereId = string;

export interface AtmosphereTheme {
  id: AtmosphereId;
  label: string;
  dot: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  highlight: string;
  softTint: string;
  softBorder: string;
  cardSurface: string;
  lightTextColor: string;
  darkTextColor: string;
  footerInk: string;
  footerInkMuted: string;
  footerBorderSubtle: string;
  footerUseLightControls: boolean;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const toLin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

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

export interface CustomSwatchPreset {
  label: string;
  hex: string;
}

export const CURATED_CUSTOM_SWATCHES: CustomSwatchPreset[] = [
  { label: "Electric Violet", hex: "#7C3AED" },
  { label: "Cyber Teal", hex: "#00C2A8" },
  { label: "Hot Magenta", hex: "#EC4899" },
  { label: "Amber Gold", hex: "#F59E0B" },
  { label: "Emerald", hex: "#10B981" },
  { label: "Sky Cyan", hex: "#0EA5E9" },
];

export function createCustomAtmosphere(hex: string, customLabel?: string): AtmosphereTheme {
  const normalized = hex.startsWith("#") ? hex.toUpperCase() : `#${hex.toUpperCase()}`;
  const { r, g, b } = hexToRgb(normalized);
  const { h, s } = hexToHsl(normalized);
  const lum = relativeLuminance(normalized);
  const isBright = lum > 0.36;
  const isDeep = lum < 0.16;

  // Keep highlight luminous so #111215 ink on var(--accent-highlight) stays ultra crisp
  const matchedHighlight =
    lum > 0.42
      ? normalized
      : s < 15
        ? "#C8F542"
        : hslToHex(h, Math.max(72, s), 76);

  const matchedSecondary = hslToHex((h + 205) % 360, Math.max(66, s), isBright ? 42 : 52);

  return {
    id: "custom",
    label: customLabel || normalized,
    dot: normalized,
    primary: normalized,
    onPrimary: isBright ? "#111215" : "#FFFFFF",
    secondary: matchedSecondary,
    highlight: matchedHighlight,
    softTint: `rgba(${r}, ${g}, ${b}, 0.14)`,
    softBorder: `rgba(${r}, ${g}, ${b}, 0.35)`,
    cardSurface: normalized,
    lightTextColor: isBright ? "#111215" : normalized,
    darkTextColor: isDeep ? matchedHighlight : normalized,
    footerInk: isBright || !isDeep ? "#111215" : "#FAF8F4",
    footerInkMuted:
      isBright || !isDeep ? "rgba(17, 18, 21, 0.86)" : "rgba(250, 248, 244, 0.86)",
    footerBorderSubtle:
      isBright || !isDeep ? "rgba(17, 18, 21, 0.72)" : "rgba(250, 248, 244, 0.45)",
    footerUseLightControls: isDeep,
  };
}

export const ATMOSPHERES: Record<string, AtmosphereTheme> = {
  solar: {
    id: "solar",
    label: "Solar Flare",
    dot: "#FF4820",
    primary: "#FF4820",
    onPrimary: "#FFFFFF",
    secondary: "#1D4ED8",
    highlight: "#C8F542",
    softTint: "#FFEBE4",
    softBorder: "rgba(255, 72, 32, 0.28)",
    cardSurface: "#FF4820",
    lightTextColor: "#FF4820",
    darkTextColor: "#FF785A",
    footerInk: "#111215",
    footerInkMuted: "rgba(17, 18, 21, 0.86)",
    footerBorderSubtle: "rgba(17, 18, 21, 0.72)",
    footerUseLightControls: false,
  },
  ultramarine: {
    id: "ultramarine",
    label: "Ultramarine",
    dot: "#1D4ED8",
    primary: "#1D4ED8",
    onPrimary: "#FFFFFF",
    secondary: "#FF4820",
    highlight: "#C8F542",
    softTint: "#E8EEFF",
    softBorder: "rgba(29, 78, 216, 0.28)",
    cardSurface: "#1D4ED8",
    lightTextColor: "#1D4ED8",
    darkTextColor: "#60A5FA",
    footerInk: "#FAF8F4",
    footerInkMuted: "rgba(250, 248, 244, 0.86)",
    footerBorderSubtle: "rgba(250, 248, 244, 0.45)",
    footerUseLightControls: true,
  },
  lime: {
    id: "lime",
    label: "Acid Lime",
    dot: "#C8F542",
    primary: "#C8F542",
    onPrimary: "#111215",
    secondary: "#1D4ED8",
    highlight: "#FF4820",
    softTint: "#F2FAD6",
    softBorder: "rgba(17, 18, 21, 0.22)",
    cardSurface: "#FF4820",
    lightTextColor: "#111215",
    darkTextColor: "#C8F542",
    footerInk: "#111215",
    footerInkMuted: "rgba(17, 18, 21, 0.86)",
    footerBorderSubtle: "rgba(17, 18, 21, 0.72)",
    footerUseLightControls: false,
  },
};

export const ATMOSPHERE_LIST: AtmosphereTheme[] = [
  ATMOSPHERES.solar,
  ATMOSPHERES.ultramarine,
  ATMOSPHERES.lime,
];
