/**
 * Nezuko Design System — JavaScript token mirror.
 * Use these values in charts, canvas, email templates and third-party
 * libraries that cannot read CSS custom properties. CSS remains the
 * single source of truth for components.
 */

export const palette = {
  primary: {
    50: "#eafff9",
    100: "#cffeee",
    200: "#a2f9de",
    300: "#67efc8",
    400: "#2eddb0",
    500: "#00c496",
    600: "#00a37c",
    700: "#008363",
    800: "#00674f",
    900: "#005240",
    950: "#002b22",
  },
  ink: {
    50: "#f2f4fb",
    100: "#e4e8f5",
    200: "#c9d1e8",
    300: "#a2afd3",
    400: "#7686b6",
    500: "#526297",
    600: "#3c4a79",
    700: "#2b375e",
    800: "#1c2645",
    900: "#111930",
    950: "#070b1f",
  },
  neutral: {
    0: "#ffffff",
    25: "#fbfcfd",
    50: "#f6f8fa",
    100: "#eef2f5",
    200: "#e1e7ec",
    300: "#c9d3dc",
    400: "#9aa8b6",
    500: "#6d7c8c",
    600: "#526170",
    700: "#3d4a57",
    800: "#28323d",
    900: "#161d25",
    950: "#0a0f15",
  },
  success: {
    50: "#ecfdf5",
    100: "#d1fae5",
    200: "#a7f3d0",
    300: "#6ee7b7",
    400: "#34d399",
    500: "#10b981",
    600: "#059669",
    700: "#047857",
    800: "#065f46",
    900: "#064e3b",
    950: "#022c22",
  },
  warning: {
    50: "#fffbeb",
    100: "#fef3c7",
    200: "#fde68a",
    300: "#fcd34d",
    400: "#fbbf24",
    500: "#f59e0b",
    600: "#d97706",
    700: "#b45309",
    800: "#92400e",
    900: "#78350f",
    950: "#451a03",
  },
  error: {
    50: "#fef2f2",
    100: "#fee2e2",
    200: "#fecaca",
    300: "#fca5a5",
    400: "#f87171",
    500: "#ef4444",
    600: "#dc2626",
    700: "#b91c1c",
    800: "#991b1b",
    900: "#7f1d1d",
    950: "#450a0a",
  },
  info: {
    50: "#eff6ff",
    100: "#dbeafe",
    200: "#bfdbfe",
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6",
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a",
    950: "#172554",
  },
} as const;

export const semantic = {
  background: "#f6f8fa",
  card: "#ffffff",
  surfaceMuted: "#eef2f5",
  border: "#e1e7ec",
  borderStrong: "#c9d3dc",
  content: "#3d4a57",
  contentMuted: "#6d7c8c",
  contentSubtle: "#9aa8b6",
  contentDark: "#161d25",
  overlay: "rgba(7, 11, 31, 0.55)",
} as const;

export const chart = {
  palette: [
    "#00c496",
    "#2b375e",
    "#f59e0b",
    "#3b82f6",
    "#8b5cf6",
    "#ef4444",
  ],
  grid: "#e1e7ec",
  axis: "#6d7c8c",
  surface: "#f6f8fa",
  status: {
    todo: "#2b375e",
    inProgress: "#f59e0b",
    done: "#00c496",
    cancelled: "#ef4444",
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
  },
} as const;

export const radii = {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.625rem",
  lg: "0.875rem",
  xl: "1.125rem",
  "2xl": "1.5rem",
  "3xl": "2rem",
  "4xl": "2.5rem",
  full: "9999px",
} as const;

export const shadows = {
  xs: "0 1px 2px 0 rgb(7 11 31 / 0.04)",
  sm: "0 1px 3px 0 rgb(7 11 31 / 0.06), 0 1px 2px -1px rgb(7 11 31 / 0.04)",
  md: "0 4px 12px -2px rgb(7 11 31 / 0.08), 0 2px 4px -2px rgb(7 11 31 / 0.04)",
  lg: "0 12px 28px -6px rgb(7 11 31 / 0.12), 0 4px 10px -4px rgb(7 11 31 / 0.06)",
  xl: "0 24px 48px -12px rgb(7 11 31 / 0.18)",
  "2xl": "0 40px 80px -20px rgb(7 11 31 / 0.28)",
  card: "0 1px 2px rgb(7 11 31 / 0.04), 0 8px 24px -12px rgb(7 11 31 / 0.10)",
  brand: "0 10px 30px -10px rgb(0 196 150 / 0.45)",
} as const;

export const motion = {
  easeStandard: "cubic-bezier(0.2, 0, 0, 1)",
  easeEmphasized: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  easeOutExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
  duration: {
    instant: 0.12,
    fast: 0.2,
    normal: 0.3,
    slow: 0.45,
    deliberate: 0.7,
  },
  fadeUp: (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
} as const;

export const breakpoints = {
  xs: "30rem",
  sm: "40rem",
  md: "48rem",
  lg: "64rem",
  xl: "80rem",
  "2xl": "96rem",
} as const;

export const zIndex = {
  base: 0,
  dropdown: 30,
  sticky: 40,
  overlay: 50,
  modal: 60,
  toast: 80,
  tooltip: 90,
} as const;
