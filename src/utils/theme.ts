export type AtmosphereId = "solar" | "ultramarine" | "lime";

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
}

export const ATMOSPHERES: Record<AtmosphereId, AtmosphereTheme> = {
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
  },
};

export const ATMOSPHERE_LIST: AtmosphereTheme[] = [
  ATMOSPHERES.solar,
  ATMOSPHERES.ultramarine,
  ATMOSPHERES.lime,
];
