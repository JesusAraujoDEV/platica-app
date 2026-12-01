import { StyleSheet, Text, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { parseIsoDate, toIsoDate } from "@/lib/dates";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";
import type { DateFieldProps } from "./DateField";

/** iOS: the compact native date control is itself the tappable field. */
export function DateField({ label, value, onChange, error, minimumDate, maximumDate }: DateFieldProps) {
  const { theme } = useTheme();
  return (
    <View style={[styles.box, { backgroundColor: theme.colors.surface }]}>
      <Text style={[typography.body, styles.flex, { color: error ? theme.colors.destructive : theme.colors.text }]}>{error || label}</Text>
      <DateTimePicker
        value={value ? parseIsoDate(value) : new Date()}
        mode="date"
        display="compact"
        minimumDate={minimumDate}
        maximumDate={maximumDate}
        onChange={(e, d) => { if (e.type === "set" && d) onChange(toIsoDate(d)); }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: "row", alignItems: "center", gap: spacing.md, borderRadius: radius.sm, paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, minHeight: 48 },
  flex: { flex: 1 },
});
