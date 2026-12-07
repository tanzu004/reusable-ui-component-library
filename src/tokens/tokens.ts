export const designTokens = {
  colors: {
    primary: "#4f46e5",
    primaryHover: "#4338ca",
    surface: "#ffffff",
    surfaceMuted: "#f8fafc",
    border: "#cbd5e1",
    text: "#0f172a",
    textMuted: "#64748b",
    danger: "#dc2626",
  },
  radii: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
  },
  spacing: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
  },
} as const;

export type DesignTokens = typeof designTokens;
