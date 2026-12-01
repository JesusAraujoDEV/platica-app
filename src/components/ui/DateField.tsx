import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { longDate } from "@/lib/dates";
import { openDatePicker, type DateLimits } from "@/lib/openDatePicker";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

export interface DateFieldProps extends DateLimits {
  label: string;
  value: string;
  onChange: (iso: string) => void;
  error?: string | null;
}

/** Android: the date in words ("lunes, 30 de noviembre"); tapping opens the native calendar. iOS/web: see DateField.ios/.web. */
export function DateField({ label, value, onChange, error, minimumDate, maximumDate }: DateFieldProps) {
  const { t, i18n } = useTranslation();
  const { theme } = useTheme();
  return (
    <View style={styles.wrap}>
      <Text style={[typography.footnote, styles.label, { color: theme.colors.textMuted }]}>{label}</Text>
      <TouchableOpacity
        style={[styles.box, { backgroundColor: theme.colors.surface, borderColor: error ? theme.colors.destructive : "transparent" }]}
        onPress={() => openDatePicker(value, onChange, { minimumDate, maximumDate })}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Text style={[typography.body, styles.flex, { color: value ? theme.colors.text : theme.colors.textTertiary }]}>
          {value ? longDate(value, i18n.language) : t("common.pickDate")}
        </Text>
        <Ionicons name="calendar-outline" size={20} color={theme.colors.primary} />
      </TouchableOpacity>
      {error ? <Text style={[typography.footnote, { color: theme.colors.destructive }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { marginLeft: spacing.lg },
  box: { flexDirection: "row", alignItems: "center", gap: spacing.md, borderRadius: radius.sm, borderWidth: 1, paddingVertical: spacing.md, paddingHorizontal: spacing.lg, minHeight: 48 },
  flex: { flex: 1 },
});
