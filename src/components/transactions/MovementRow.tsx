import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { formatAmount } from "@/lib/formatAmount";
import type { Transaction } from "@/services/transactions";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface MovementRowProps {
  tx: Transaction;
  category: string;
  isFirst: boolean;
  isLast: boolean;
  onPress: (tx: Transaction) => void;
  onConfirm: (tx: Transaction) => void;
}

/** Inset-grouped movement cell; first/last rows carry the section's rounded corners. */
export function MovementRow({ tx, category, isFirst, isLast, onPress, onConfirm }: MovementRowProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const income = tx.type === "income";
  const tint = income ? theme.colors.primary : theme.colors.destructive;
  const corners = { borderTopLeftRadius: isFirst ? radius.md : 0, borderTopRightRadius: isFirst ? radius.md : 0, borderBottomLeftRadius: isLast ? radius.md : 0, borderBottomRightRadius: isLast ? radius.md : 0 };
  return (
    <TouchableOpacity activeOpacity={0.6} onPress={() => onPress(tx)} style={[styles.row, corners, { backgroundColor: theme.colors.surface }]} accessibilityRole="button">
      <View style={[styles.chip, { backgroundColor: tint }]}>
        <Ionicons name={income ? "arrow-down" : "arrow-up"} size={16} color={theme.colors.primaryForeground} />
      </View>
      <View style={[styles.body, !isLast && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.surfaceBorder }]}>
        <View style={styles.texts}>
          <Text style={[typography.body, { color: theme.colors.text }]} numberOfLines={1}>{tx.description || t("transactions.untitled")}</Text>
          {category ? <Text style={[typography.footnote, { color: theme.colors.textMuted }]} numberOfLines={1}>{category}</Text> : null}
        </View>
        {tx.status === "pending" ? (
          <TouchableOpacity onPress={() => onConfirm(tx)} hitSlop={8} style={[styles.confirm, { backgroundColor: theme.colors.fill }]}>
            <Text style={[typography.footnote, { color: theme.colors.primary, fontWeight: "600" }]}>{t("transactions.confirm")}</Text>
          </TouchableOpacity>
        ) : null}
        <Text style={[typography.headline, { color: income ? theme.colors.primary : theme.colors.text }]}>
          {`${income ? "+" : "-"}${formatAmount(Math.abs(tx.amount), tx.currency ?? "USD")}`}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginHorizontal: spacing.lg, paddingLeft: spacing.lg, gap: spacing.md },
  chip: { width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  body: { flex: 1, flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: 10, paddingRight: spacing.lg, minHeight: 56 },
  texts: { flex: 1, gap: 2 },
  confirm: { borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
});
