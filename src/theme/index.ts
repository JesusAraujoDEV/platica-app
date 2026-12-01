import { colors } from "./colors";

export type ThemeMode = "light" | "dark";

type Palette = keyof typeof colors;

export interface Theme {
  mode: ThemeMode;
  colors: {
    /** Single accent (buttons, links, income, progress). */
    primary: string;
    primaryForeground: string;
    /** Secondary text / icon tint on an accent surface. */
    primaryForegroundSoft: string;
    /** Faint chip fill on an accent surface. */
    primaryForegroundFaint: string;
    /** Modal scrim and shadow color. */
    backdrop: string;
    shadow: string;
    /** Grouped screen background (#F2F2F7 / #000). */
    background: string;
    /** Inset-grouped cell / card background. */
    surface: string;
    /** Inputs and nested fills inside a surface. */
    surfaceAlt: string;
    /** Hairline separators and input borders. */
    surfaceBorder: string;
    /** Segmented-control track, progress track, icon chips. */
    fill: string;
    text: string;
    textMuted: string;
    textTertiary: string;
    destructive: string;
    warning: string;
    success: string;
    icon: string;
    tabBar: string;
    tabBarBorder: string;
    tabBarActive: string;
    tabBarInactive: string;
  };
}

function build(mode: ThemeMode): Theme {
  const pick = (key: Palette) => colors[key][mode];
  return {
    mode,
    colors: {
      primary: pick("accent"),
      primaryForeground: "#FFFFFF",
      primaryForegroundSoft: "rgba(255,255,255,0.8)",
      primaryForegroundFaint: "rgba(255,255,255,0.18)",
      backdrop: "rgba(0,0,0,0.4)",
      shadow: "#000000",
      background: pick("groupedBackground"),
      surface: pick("secondaryGroupedBackground"),
      surfaceAlt: pick("tertiaryGroupedBackground"),
      surfaceBorder: pick("separator"),
      fill: pick("fill"),
      text: pick("label"),
      textMuted: pick("secondaryLabel"),
      textTertiary: pick("tertiaryLabel"),
      destructive: pick("red"),
      warning: pick("orange"),
      success: pick("green"),
      icon: pick("secondaryLabel"),
      tabBar: pick("secondaryGroupedBackground"),
      tabBarBorder: pick("separator"),
      tabBarActive: pick("accent"),
      tabBarInactive: pick("tertiaryLabel"),
    },
  };
}

export const lightTheme = build("light");
export const darkTheme = build("dark");

export { colors };
export { typography, spacing, radius } from "./tokens";
