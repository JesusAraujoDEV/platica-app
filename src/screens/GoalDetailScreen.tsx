import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { ContributeSheet } from "@/components/goals/ContributeSheet";
import { GoalSheet } from "@/components/goals/GoalSheet";
import { GoalSummary } from "@/components/goals/GoalSummary";
import { RemoteState } from "@/components/RemoteState";
import { Button } from "@/components/ui/Button";
import { GroupedList } from "@/components/ui/GroupedList";
import { HeaderButton } from "@/components/ui/HeaderButton";
import { ListRow } from "@/components/ui/ListRow";
import { Screen } from "@/components/ui/Screen";
import { useGoalDetail } from "@/hooks/useGoalDetail";
import { longDate } from "@/lib/dates";
import { formatAmount } from "@/lib/formatAmount";
import { spacing } from "@/theme";

export function GoalDetailScreen() {
  const { t, i18n } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const detail = useGoalDetail(String(id));
  const [sheet, setSheet] = useState<"contribute" | "edit" | null>(null);
  const [busy, setBusy] = useState(false);
  const goal = detail.goal;
  const fail = (e: unknown) => Alert.alert(t("common.error"), e instanceof Error ? e.message : String(e));

  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    try {
      await action();
      setSheet(null);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }

  const ask = (title: string, body: string, onYes: () => void) =>
    Alert.alert(title, body, [{ text: t("common.cancel"), style: "cancel" }, { text: t("common.delete"), style: "destructive", onPress: onYes }]);
  const confirmDeleteGoal = () => ask(t("goals.deleteGoal"), t("goals.deleteGoalMessage"), () => detail.remove().then(() => router.back()).catch(fail));
  const confirmDeleteContribution = (cid: string) =>
    ask(t("goals.deleteContribution"), t("goals.deleteContributionMessage"), () => void detail.removeContribution(cid).catch(fail));

  const header = <HeaderButton icon="create-outline" label={t("goals.edit")} onPress={() => setSheet("edit")} />;
  if (!goal) {
    return (
      <Screen title={t("goals.title")} back>
        <RemoteState loading={detail.loading} error={detail.error} onRetry={() => void detail.reload()} />
      </Screen>
    );
  }
  const dateOrDash = (iso: string | null) => (iso ? longDate(iso, i18n.language) : "—");
  return (
    <>
      <Screen title={goal.name} back right={header} refreshing={detail.loading} onRefresh={() => void detail.reload()}>
        <GoalSummary goal={goal} />
        {goal.status !== "completed" ? (
          <View style={styles.cta}><Button title={t("goals.contribute")} onPress={() => setSheet("contribute")} /></View>
        ) : null}
        <GroupedList>
          <ListRow key="inst" title={t("goals.installment")} value={goal.installment_amount != null ? formatAmount(goal.installment_amount, goal.currency) : "—"} />
          <ListRow key="next" title={t("goals.next")} value={dateOrDash(goal.next_contribution_date)} />
          <ListRow key="rem" title={t("goals.remaining")} value={formatAmount(goal.remaining_amount, goal.currency)} />
          <ListRow key="date" title={t("goals.targetDateShort")} value={dateOrDash(goal.target_date)} />
        </GroupedList>
        <GroupedList header={t("goals.contributions")} footer={goal.contributions.length ? t("goals.contributionHint") : t("goals.noContributions")}>
          {goal.contributions.map((c) => (
            <ListRow key={c.id} title={formatAmount(c.amount, goal.currency)} subtitle={c.note ?? undefined} value={dateOrDash(c.date)} onLongPress={() => confirmDeleteContribution(c.id)} />
          ))}
        </GroupedList>
        <GroupedList>
          <ListRow key="del" title={t("goals.deleteGoal")} destructive onPress={confirmDeleteGoal} />
        </GroupedList>
      </Screen>
      <ContributeSheet
        visible={sheet === "contribute"}
        currency={goal.currency}
        suggested={goal.installment_amount}
        submitting={busy}
        onClose={() => setSheet(null)}
        onSubmit={(p) => void run(() => detail.contribute(p))}
      />
      <GoalSheet visible={sheet === "edit"} editing={goal} submitting={busy} onClose={() => setSheet(null)} onSubmit={(p) => void run(() => detail.update(p))} />
    </>
  );
}

const styles = StyleSheet.create({ cta: { marginHorizontal: spacing.lg, marginTop: -spacing.md, marginBottom: spacing.xxl } });
