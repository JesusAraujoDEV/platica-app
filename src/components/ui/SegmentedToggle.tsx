import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import { radius, typography } from "@/theme";

export interface SegmentedOption<T extends string | number> {
  label: string;
  value: T;
}

interface SegmentedToggleProps<T extends string | number> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** The SegmentedControl: iOS grey track with a raised white (dark: grey) selected segment. */
export function SegmentedToggle<T extends string | number>({ options, value, onChange }: SegmentedToggleProps<T>) {
  const { theme } = useTheme();
  const selectedBg = theme.mode === "dark" ? theme.colors.textTertiary : theme.colors.surface;

  return (
    <View style={[styles.track, { backgroundColor: theme.colors.fill }]} accessibilityRole="tablist">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <TouchableOpacity
            key={String(option.value)}
            style={[styles.segment, active && [styles.raised, { backgroundColor: selectedBg, shadowColor: theme.colors.shadow }]]}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <Text style={[typography.footnote, styles.label, { color: theme.colors.text }, active && styles.activeLabel]} numberOfLines={1}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: "row", borderRadius: radius.sm - 1, padding: 2 },
  segment: { flex: 1, borderRadius: radius.sm - 3, minHeight: 34, paddingHorizontal: 6, alignItems: "center", justifyContent: "center" },
  raised: { shadowOpacity: 0.12, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  label: { fontWeight: "500" },
  activeLabel: { fontWeight: "600" },
});
