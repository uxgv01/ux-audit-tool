import type { Severity, ScoringMode } from "./types";

export const BRAND = "#FA2993";
export const BRAND_LOW = "#FEF1F7";
export const BRAND_HIGH = "#E10975";
export const BG = "#F7F7F8";
export const SURFACE = "#FFFFFF";
export const TEXT1 = "#1A1A1A";
export const TEXT2 = "#474747";
export const TEXT3 = "#696969";
export const BORDER = "#EBEBEB";

export interface SeverityConfig {
  c: string;
  bg: string;
  l: string;
}

export const sevCfg: Record<Severity, SeverityConfig> = {
  critical: { c: "#DC2626", bg: "#FEF2F2", l: "Critical" },
  warning: { c: "#D97706", bg: "#FFFBEB", l: "Warning" },
};

export const modeColors: Record<ScoringMode, string> = {
  deduction: "#DC2626",
  judgment: "#7C3AED",
  bonus: "#059669",
};

export const modeLabels: Record<ScoringMode, string> = {
  deduction: "감점",
  judgment: "AI판단",
  bonus: "가점",
};
