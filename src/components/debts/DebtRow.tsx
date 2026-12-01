import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { shortDate, today } from "@/lib/dates";
import { formatAmount } from "@/lib/formatAmount";
import type { Debt } from "@/services/debts";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface DebtRowProps {
  debt: Debt;
  onEdit: (debt: Debt) => void;
  onPay: (debt: Debt) => void;
  onDelete: (debt: Debt) => void;
}

// Same formula as the web card (computeDebtProgress): paid / total, clamped.
const progressOf = (debt: Debt) => (debt.totalAmount > 0 ? debt.paidAmount / debt.totalAmount : 0);

/** Grouped-list cell: who, what's left, progress, due date, and a Pay/Collect pill. Long-press deletes. */
export function DebtRow({ debt, onEdit, onPay, onDelete }: DebtRowProps) {
  const { t, i18n } = useTranslation();
  const { theme } = useTheme();
  const open = debt.status !== "paid";
  const overdue = open && !!debt.dueDate && debt.dueDate < today();
  const due = debt.dueDate ? shortDate(debt.dueDate, i18n.language) : t("debts.noDueDate");
  return (
    <TouchableOpacity style={styles.row} onPress={() => onEdit(debt)} onLongPress={() => onDelete(debt)} activeOpacity={0.6} accessibilityRole="button">
      <View style={styles.head}>
        <View style={styles.texts}>
          <Text style={[typography.headline, { color: theme.colors.text }]} numberOfLines={1}>{debt.contactName}</Text>
          {debt.description ? <Text style={[typography.footnote, { color: theme.colors.textMuted }]} numberOfLines={1}>{debt.description}</Text> : null}
        </View>
        <Text style={[typography.headline, { color: theme.colors.text }]}>{formatAmount(debt.remaining, debt.currency)}</Text>
      </View>
      {open ? <ProgressBar value={progressOf(debt)} /> : null}
      <View style={styles.head}>
        <Text style={[typography.footnote, styles.texts, { color: overdue ? theme.colors.destructive : theme.colors.textMuted }]}>
          {`${due} · ${t(`debts.status.${debt.status}`)}`}
        </Text>
        {open ? (
          <TouchableOpacity onPress={() => onPay(debt)} hitSlop={8} style={[styles.pill, { backgroundColor: theme.colors.fill }]} accessibilityRole="button">
            <Text style={[typography.footnote, styles.pillText, { color: theme.colors.primary }]}>
              {debt.type === "receivable" ? t("debts.collect") : t("debts.pay")}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.sm },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  texts: { flex: 1, gap: 2 },
  pill: { borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: 5 },
  pillText: { fontWeight: "600" },
});
