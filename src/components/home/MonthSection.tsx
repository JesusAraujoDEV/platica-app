import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/Card";
import { Money } from "@/components/ui/Money";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { GlobalBalance } from "@/services/summary";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";

/** This month's income vs expenses (USD-equivalent, shown in the display currency). */
export function MonthSection({ month }: { month: GlobalBalance }) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const income = month.income_total_usd;
  const expense = month.expense_total_usd;
  const spentShare = income > 0 ? expense / income : expense > 0 ? 1 : 0;
  return (
    <View style={styles.wrap}>
      <Text style={[typography.footnote, styles.header, { color: theme.colors.textMuted }]}>{t("home.month")}</Text>
      <Card style={styles.card}>
        <View style={styles.cols}>
          <View style={styles.col}>
            <Text style={[typography.footnote, { color: theme.colors.textMuted }]}>{t("home.income")}</Text>
            <Money amountUsd={income} style={[typography.title, { color: theme.colors.primary }]} />
          </View>
          <View style={styles.col}>
            <Text style={[typography.footnote, { color: theme.colors.textMuted }]}>{t("home.expense")}</Text>
            <Money amountUsd={expense} style={[typography.title, { color: theme.colors.destructive }]} />
          </View>
        </View>
        <ProgressBar value={spentShare} color={spentShare > 1 ? theme.colors.destructive : theme.colors.warning} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: spacing.lg, marginBottom: spacing.xxl },
  header: { marginLeft: spacing.lg, marginBottom: 6 },
  card: { gap: spacing.md },
  cols: { flexDirection: "row" },
  col: { flex: 1, gap: 2 },
});
