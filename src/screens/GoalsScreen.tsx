import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { useReloadOnFocus } from "@/hooks/useReloadOnFocus";
import { GoalRow } from "@/components/goals/GoalRow";
import { GoalSheet } from "@/components/goals/GoalSheet";
import { RemoteState } from "@/components/RemoteState";
import { Button } from "@/components/ui/Button";
import { GroupedList } from "@/components/ui/GroupedList";
import { HeaderButton } from "@/components/ui/HeaderButton";
import { Screen } from "@/components/ui/Screen";
import { useRemoteData } from "@/hooks/useRemoteData";
import { createSavingsGoal, fetchSavingsGoals, type SavingsGoal, type SavingsGoalPayload } from "@/services/savingsGoals";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";

export function GoalsScreen() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { data, loading, error, reload } = useRemoteData(fetchSavingsGoals);
  const [creating, setCreating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  useReloadOnFocus(reload);
  const openGoal = (g: SavingsGoal) => router.push(`/feature/goal/${g.id}`);

  async function create(payload: SavingsGoalPayload) {
    setSubmitting(true);
    try {
      await createSavingsGoal(payload);
      setCreating(false);
      await reload();
    } catch (e) {
      Alert.alert(t("common.error"), e instanceof Error ? e.message : String(e));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Screen title={t("goals.title")} right={<HeaderButton icon="add-circle" label={t("goals.new")} onPress={() => setCreating(true)} />} refreshing={loading && !!data} onRefresh={() => void reload()}>
        {!data ? <RemoteState loading={loading} error={error} onRetry={() => void reload()} /> : null}
        {data && !data.length ? (
          <View style={styles.empty}>
            <Ionicons name="flag-outline" size={44} color={theme.colors.primary} />
            <Text style={[typography.title, styles.center, { color: theme.colors.text }]}>{t("goals.empty")}</Text>
            <Text style={[typography.body, styles.center, { color: theme.colors.textMuted }]}>{t("goals.emptyHint")}</Text>
            <Button title={t("goals.new")} onPress={() => setCreating(true)} style={styles.cta} />
          </View>
        ) : null}
        {data?.length ? (
          <GroupedList>
            {data.map((g) => <GoalRow key={g.id} goal={g} onPress={openGoal} />)}
          </GroupedList>
        ) : null}
      </Screen>
      <GoalSheet visible={creating} editing={null} submitting={submitting} onClose={() => setCreating(false)} onSubmit={(p) => void create(p)} />
    </>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: "center", gap: spacing.md, paddingHorizontal: spacing.xxl, paddingTop: spacing.xxl },
  center: { textAlign: "center" },
  cta: { alignSelf: "stretch", marginTop: spacing.sm },
});
