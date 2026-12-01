/**
 * iOS-style system palette (light / dark pairs) plus the single Platica accent.
 * Values follow Apple's HIG system colors so the app reads as native-iOS on Android too.
 */
export const colors = {
  accent: { light: "#0E7C6B", dark: "#2EC4A6" },
  groupedBackground: { light: "#F2F2F7", dark: "#000000" },
  secondaryGroupedBackground: { light: "#FFFFFF", dark: "#1C1C1E" },
  tertiaryGroupedBackground: { light: "#F2F2F7", dark: "#2C2C2E" },
  label: { light: "#000000", dark: "#FFFFFF" },
  secondaryLabel: { light: "#6C6C70", dark: "#98989F" },
  tertiaryLabel: { light: "#AEAEB2", dark: "#5A5A5F" },
  separator: { light: "#C6C6C8", dark: "#38383A" },
  fill: { light: "#E3E3E8", dark: "#2C2C2E" },
  red: { light: "#FF3B30", dark: "#FF453A" },
  orange: { light: "#FF9500", dark: "#FF9F0A" },
  green: { light: "#34C759", dark: "#30D158" },
  blue: { light: "#007AFF", dark: "#0A84FF" },
} as const;
