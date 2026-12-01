import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface ChargeCalloutProps {
  onCharge: () => void;
  onExpense: () => void;
}

/** Home's one bold element: the one-tap "Cobrar consulta" entry, with a quieter expense action under it. */
export function ChargeCallout({ onCharge, onExpense }: ChargeCalloutProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const onAccent = theme.colors.primaryForeground;
  const onAccentSoft = theme.colors.primaryForegroundSoft;
  return (
    <View style={styles.wrap}>
      <TouchableOpacity
        style={[styles.charge, { backgroundColor: theme.colors.primary }]}
        onPress={onCharge}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={t("home.charge")}
      >
        <View style={[styles.icon, { backgroundColor: theme.colors.primaryForegroundFaint }]}>
          <Ionicons name="cash-outline" size={28} color={onAccent} />
        </View>
        <View style={styles.texts}>
          <Text style={[typography.title, { color: onAccent }]}>{t("home.charge")}</Text>
          <Text style={[typography.subhead, { color: onAccentSoft }]}>{t("home.chargeHint")}</Text>
        </View>
        <Ionicons name="chevron-forward" size={22} color={onAccentSoft} />
      </TouchableOpacity>
      <Button title={t("home.addExpense")} variant="tinted" onPress={onExpense} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: spacing.lg, marginBottom: spacing.xxl, gap: spacing.md },
  charge: { flexDirection: "row", alignItems: "center", gap: spacing.lg, borderRadius: radius.lg, padding: spacing.xl, minHeight: 96 },
  icon: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  texts: { flex: 1, gap: 2 },
});
