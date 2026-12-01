import { useMemo, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { DebtForm, type DebtFormValues } from "@/components/debts/DebtForm";
import { DebtRow } from "@/components/debts/DebtRow";
import { PayDebtForm, type PayDebtValues } from "@/components/debts/PayDebtForm";
import { RemoteState } from "@/components/RemoteState";
import { Card } from "@/components/ui/Card";
import { FormSheet } from "@/components/ui/FormSheet";
import { GroupedList } from "@/components/ui/GroupedList";
import { HeaderButton } from "@/components/ui/HeaderButton";
import { Screen } from "@/components/ui/Screen";
import { SegmentedToggle } from "@/components/ui/SegmentedToggle";
import { useRemoteData } from "@/hooks/useRemoteData";
import { formatAmount } from "@/lib/formatAmount";
import { fetchCategories } from "@/services/categories";
import { createDebt, deleteDebt, fetchDebts, payDebt, updateDebt, type Debt, type DebtType } from "@/services/debts";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";

function totalsByCurrency(debts: Debt[]): string {
  const sums = debts.filter((d) => d.status !== "paid").reduce<Record<string, number>>((acc, d) => ({ ...acc, [d.currency]: (acc[d.currency] ?? 0) + d.remaining }), {});
  return Object.entries(sums).map(([cur, v]) => formatAmount(v, cur)).join("  ·  ") || formatAmount(0, "USD");
}

export function DebtsScreen() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { data, loading, error, reload } = useRemoteData(fetchDebts);
  const { data: categories } = useRemoteData(fetchCategories);
  const [side, setSide] = useState<DebtType>("payable");
  const [editing, setEditing] = useState<Debt | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [payTarget, setPayTarget] = useState<Debt | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fail = (e: unknown) => Alert.alert(t("common.error"), e instanceof Error ? e.message : String(e));
  const categoryOptions = useMemo(() => (categories ?? []).filter((c) => !c.isSystem).map((c) => ({ label: c.name, value: c.id })), [categories]);
  const list = (data ?? []).filter((d) => d.type === side);
  const open = (debt: Debt | null) => { setEditing(debt); setFormOpen(true); };

  async function run(action: () => Promise<unknown>, close: () => void) {
    setSubmitting(true);
    try {
      await action();
      close();
      await reload();
    } catch (e) {
      fail(e);
    } finally {
      setSubmitting(false);
    }
  }

  const submitForm = (v: DebtFormValues) => run(
    () => (editing ? updateDebt(editing.id, { contactName: v.contactName, description: v.description, totalAmount: v.totalAmount, dueDate: v.dueDate, categoryId: v.categoryId }) : createDebt(v)),
    () => setFormOpen(false),
  );
  const submitPay = (v: PayDebtValues) => payTarget && run(
    () => payDebt(payTarget.id, { amount: v.amount, currency: payTarget.currency, accountId: v.accountId, date: v.date }),
    () => setPayTarget(null),
  );
  const confirmDelete = (debt: Debt) =>
    Alert.alert(t("debts.deleteTitle"), t("debts.deleteMessage"), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("common.delete"), style: "destructive", onPress: () => deleteDebt(debt.id).then(reload).catch(fail) },
    ]);

  return (
    <>
      <Screen title={t("debts.title")} right={<HeaderButton icon="add-circle" label={t("debts.newTitle")} onPress={() => open(null)} />} refreshing={loading && !!data} onRefresh={() => void reload()}>
        <View style={styles.top}>
          <SegmentedToggle<DebtType> value={side} onChange={setSide} options={[{ label: t("debts.payable"), value: "payable" }, { label: t("debts.receivable"), value: "receivable" }]} />
          <Card style={styles.total}>
            <Text style={[typography.footnote, { color: theme.colors.textMuted }]}>{side === "payable" ? t("debts.totalPayable") : t("debts.totalReceivable")}</Text>
            <Text style={[typography.title, { color: side === "payable" ? theme.colors.destructive : theme.colors.primary }]}>{totalsByCurrency(list)}</Text>
          </Card>
        </View>
        {!data ? <RemoteState loading={loading} error={error} onRetry={() => void reload()} /> : null}
        <GroupedList footer={data && !list.length ? t(side === "payable" ? "debts.emptyPayable" : "debts.emptyReceivable") : undefined}>
          {list.map((d) => <DebtRow key={d.id} debt={d} onEdit={open} onPay={setPayTarget} onDelete={confirmDelete} />)}
        </GroupedList>
      </Screen>
      <FormSheet visible={formOpen} onClose={() => setFormOpen(false)} title={editing ? t("debts.editTitle") : t("debts.newTitle")}>
        <DebtForm key={editing?.id ?? "new"} categoryOptions={categoryOptions} initial={editing} submitting={submitting} onSubmit={submitForm} />
      </FormSheet>
      <FormSheet visible={!!payTarget} onClose={() => setPayTarget(null)} title={payTarget?.type === "receivable" ? t("debts.collect") : t("debts.pay")}>
        <PayDebtForm key={payTarget?.id ?? "pay"} submitting={submitting} onSubmit={submitPay} />
      </FormSheet>
    </>
  );
}

const styles = StyleSheet.create({
  top: { marginHorizontal: spacing.lg, marginBottom: spacing.xl, gap: spacing.md },
  total: { gap: 2 },
});
