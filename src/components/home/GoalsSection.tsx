import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { GoalRow } from "@/components/goals/GoalRow";
import { GroupedList } from "@/components/ui/GroupedList";
import { ListRow } from "@/components/ui/ListRow";
import type { SavingsGoal } from "@/services/savingsGoals";

const SHOWN = 3;

/** Up to three active goals; a notice instead of failing Home when the goals API is missing. */
export function GoalsSection({ goals }: { goals: SavingsGoal[] | null }) {
  const { t } = useTranslation();
  if (!goals) return <GroupedList header={t("home.goals")} footer={t("home.goalsUnavailable")}>{null}</GroupedList>;
  const openGoal = (g: SavingsGoal) => router.push(`/feature/goal/${g.id}`);
  const openAll = () => router.push("/goals");
  return (
    <GroupedList header={t("home.goals")}>
      {goals.slice(0, SHOWN).map((g) => <GoalRow key={g.id} goal={g} onPress={openGoal} />)}
      <ListRow key="all" title={goals.length ? t("common.seeAll") : t("home.goalsEmpty")} chevron onPress={openAll} />
    </GroupedList>
  );
}
