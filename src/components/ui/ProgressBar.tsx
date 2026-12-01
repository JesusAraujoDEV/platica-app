import { StyleSheet, View } from "react-native";
import { useTheme } from "@/theme/ThemeContext";

interface ProgressBarProps {
  /** 0..1 — clamped. */
  value: number;
  color?: string;
  height?: number;
}

const DEFAULT_HEIGHT = 6;

export function ProgressBar({ value, color, height = DEFAULT_HEIGHT }: ProgressBarProps) {
  const { theme } = useTheme();
  const pct = Math.max(0, Math.min(value, 1)) * 100;
  return (
    <View
      style={[styles.track, { height, borderRadius: height / 2, backgroundColor: theme.colors.fill }]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct) }}
    >
      <View style={{ width: `${pct}%`, height, borderRadius: height / 2, backgroundColor: color ?? theme.colors.primary }} />
    </View>
  );
}

const styles = StyleSheet.create({ track: { overflow: "hidden", width: "100%" } });
