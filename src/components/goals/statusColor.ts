import type { GoalStatus } from "@/services/savingsGoals";
import type { Theme } from "@/theme";

export function statusColor(status: GoalStatus, theme: Theme): string {
  if (status === "completed") return theme.colors.success;
  if (status === "behind") return theme.colors.warning;
  if (status === "overdue") return theme.colors.destructive;
  return theme.colors.primary;
}
