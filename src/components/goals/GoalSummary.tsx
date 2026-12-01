import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatAmount } from "@/lib/formatAmount";
import type { SavingsGoal } from "@/services/savingsGoals";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";
import { statusColor } from "./statusColor";

const PERCENT = 100;

/** Big saved amount, progress and status for the goal detail header. */
export function GoalSummary({ goal }: { goal: SavingsGoal }) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const tint = statusColor(goal.status, theme);
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <Text style={[typography.footnote, styles.grow, { color: theme.colors.textMuted }]}>{t("goals.saved")}</Text>
        <Text style={[typography.footnote, { color: tint, fontWeight: "600" }]}>{t(`goals.status.${goal.status}`)}</Text>
      </View>
      <Text style={[typography.amount, { color: theme.colors.text }]} adjustsFontSizeToFit numberOfLines={1}>
        {formatAmount(goal.saved_amount, goal.currency)}
      </Text>
      <ProgressBar value={goal.progress} color={tint} height={10} />
      <View style={styles.row}>
        <Text style={[typography.subhead, styles.grow, { color: theme.colors.textMuted }]}>
          {t("goals.of", { target: formatAmount(goal.target_amount, goal.currency) })}
        </Text>
        <Text style={[typography.subhead, { color: theme.colors.textMuted }]}>{`${Math.round(goal.progress * PERCENT)}%`}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: spacing.lg, marginBottom: spacing.xxl, gap: spacing.sm },
  row: { flexDirection: "row", alignItems: "center" },
  grow: { flex: 1 },
});
