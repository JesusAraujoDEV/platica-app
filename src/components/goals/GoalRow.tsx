import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatAmount } from "@/lib/formatAmount";
import type { SavingsGoal } from "@/services/savingsGoals";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";
import { statusColor } from "./statusColor";

interface GoalRowProps {
  goal: SavingsGoal;
  onPress: (goal: SavingsGoal) => void;
}

/** Grouped-list cell for a goal: name + status, progress bar, saved of target. */
export function GoalRow({ goal, onPress }: GoalRowProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const tint = statusColor(goal.status, theme);
  return (
    <TouchableOpacity style={styles.row} onPress={() => onPress(goal)} activeOpacity={0.6} accessibilityRole="button">
      <View style={styles.head}>
        <Text style={[typography.headline, styles.name, { color: theme.colors.text }]} numberOfLines={1}>{goal.name}</Text>
        <Text style={[typography.footnote, { color: tint }]}>{t(`goals.status.${goal.status}`)}</Text>
        <Ionicons name="chevron-forward" size={18} color={theme.colors.textTertiary} />
      </View>
      <ProgressBar value={goal.progress} color={tint} />
      <Text style={[typography.footnote, { color: theme.colors.textMuted }]}>
        {formatAmount(goal.saved_amount, goal.currency)} {t("goals.of", { target: formatAmount(goal.target_amount, goal.currency) })}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.sm },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  name: { flex: 1 },
});
