import { BRAND, TEXT3 } from "../lib/theme";

interface IconProps {
  size?: number;
  color?: string;
}

export const IconBadge = ({ size = 24, color = TEXT3 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="20" r="12" stroke={color} strokeWidth="3" />
    <path d="M18 30l-3 14 9-5 9 5-3-14" stroke={color} strokeWidth="3" strokeLinejoin="round" />
    <path
      d="M24 14l2 4 4.5.7-3.3 3.1.8 4.5L24 24l-4 2.3.8-4.5-3.3-3.1L22 18z"
      fill={color}
    />
  </svg>
);

export const IconBell = ({ size = 24, color = TEXT3 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 4c-7.2 0-13 5.8-13 13v9l-3 6h32l-3-6v-9c0-7.2-5.8-13-13-13z"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M20 35c0 2.2 1.8 4 4 4s4-1.8 4-4" stroke={color} strokeWidth="3" />
  </svg>
);

export const IconFile = ({ size = 24, color = TEXT3 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M12 6h16l10 10v26H12V6z"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M28 6v10h10" stroke={color} strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

export const IconFolder = ({ size = 24, color = TEXT3 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M6 12h14l4 4h18v24H6V12z"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M18 28l4 4 8-8"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconPlay = ({ size = 24, color = TEXT3 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="6" y="6" width="36" height="36" rx="4" stroke={color} strokeWidth="3" />
    <path d="M20 16v16l12-8z" fill={color} />
  </svg>
);

export const IconSearch = ({ size = 24, color = TEXT3 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="21" cy="21" r="12" stroke={color} strokeWidth="3.5" />
    <path d="M30 30l10 10" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const IconGrid = ({ size = 24, color = TEXT3 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="6" y="6" width="16" height="16" rx="2" stroke={color} strokeWidth="3" />
    <rect x="26" y="6" width="16" height="16" rx="2" stroke={color} strokeWidth="3" />
    <rect x="6" y="26" width="16" height="16" rx="2" stroke={color} strokeWidth="3" />
    <rect x="26" y="26" width="16" height="16" rx="2" stroke={color} strokeWidth="3" />
  </svg>
);

export const IconLogo = () => (
  <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="4" width="18" height="18" rx="2" fill={BRAND} />
    <rect x="26" y="26" width="18" height="18" rx="2" fill={BRAND} />
    <rect
      x="26"
      y="4"
      width="18"
      height="18"
      rx="2"
      transform="rotate(45 35 13)"
      fill={BRAND}
    />
  </svg>
);

export const IconUp = ({ size = 16, color = "#059669" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 17l6-6 4 4 6-8"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 7h6v6"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconDown = ({ size = 16, color = "#DC2626" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 7l6 6 4-4 6 8"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 17h6v-6"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconPlus = ({ size = 16, color = "#059669" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} />
    <path d="M12 7v10M7 12h10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconChev = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 9l6 6 6-6"
      stroke="rgba(255,255,255,0.3)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
