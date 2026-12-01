import { useCallback, useMemo, useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, SectionList, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HeaderButton } from "@/components/ui/HeaderButton";
import { LargeTitle } from "@/components/ui/LargeTitle";
import { RemoteState } from "@/components/RemoteState";
import { MovementRow } from "@/components/transactions/MovementRow";
import { TransactionForm } from "@/components/transactions/TransactionForm";
import { TransferForm } from "@/components/transactions/TransferForm";
import { useRemoteData } from "@/hooks/useRemoteData";
import { useTransactionsFeed } from "@/hooks/useTransactionsFeed";
import { addDays, longDate, today } from "@/lib/dates";
import { fetchAccounts } from "@/services/accounts";
import { fetchCategories } from "@/services/categories";
import { confirmTransaction, type MoneyCurrency, type Transaction } from "@/services/transactions";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";

const loadRefs = () => Promise.all([fetchAccounts(), fetchCategories()]).then(([accounts, categories]) => ({ accounts, categories }));

function groupByDay(items: Transaction[]): { date: string; data: Transaction[] }[] {
  const out: { date: string; data: Transaction[] }[] = [];
  for (const tx of items) {
    const last = out[out.length - 1];
    if (last?.date === tx.date) last.data.push(tx);
    else out.push({ date: tx.date, data: [tx] });
  }
  return out;
}

export function TransactionsScreen() {
  const { t, i18n } = useTranslation();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const feed = useTransactionsFeed();
  const refs = useRemoteData(loadRefs);
  const [sheet, setSheet] = useState<"tx" | "transfer" | null>(null);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const sections = useMemo(() => groupByDay(feed.items), [feed.items]);
  const now = today();

  const dayTitle = (iso: string) => {
    if (iso === now) return t("common.today");
    if (iso === addDays(now, -1)) return t("common.yesterday");
    return longDate(iso, i18n.language);
  };
  const categoryName = (id: string) => refs.data?.categories.find((c) => c.id === id)?.name ?? "";
  const open = (tx: Transaction | null) => { setEditing(tx); setSheet("tx"); };
  const onSaved = useCallback(() => { setSheet(null); setEditing(null); void feed.reload(); }, [feed]);

  const confirm = async (tx: Transaction) => {
    try {
      await confirmTransaction(tx.id, { accountId: Number(tx.accountId), date: tx.date, amount: tx.amount, currency: (tx.currency ?? "USD") as MoneyCurrency });
      void feed.reload();
    } catch (e) {
      Alert.alert(t("common.error"), e instanceof Error ? e.message : String(e));
    }
  };

  const header = (
    <LargeTitle
      title={t("transactions.title")}
      right={<>
        <HeaderButton icon="swap-horizontal" label={t("transactions.transferTitle")} onPress={() => setSheet("transfer")} />
        <HeaderButton icon="add-circle" label={t("transactions.addTitle")} onPress={() => open(null)} />
      </>}
    />
  );

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <SectionList
        sections={sections}
        keyExtractor={(tx) => tx.id}
        contentContainerStyle={{ paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.xxl }}
        stickySectionHeadersEnabled={false}
        onEndReachedThreshold={0.4}
        onEndReached={() => void feed.loadMore()}
        refreshControl={<RefreshControl refreshing={feed.refreshing && feed.items.length > 0} onRefresh={() => void feed.reload()} tintColor={theme.colors.primary} />}
        ListHeaderComponent={header}
        ListEmptyComponent={feed.refreshing || feed.error
          ? <RemoteState loading={feed.refreshing} error={feed.error} onRetry={() => void feed.reload()} />
          : <Text style={[typography.body, styles.empty, { color: theme.colors.textMuted }]}>{t("transactions.empty")}</Text>}
        ListFooterComponent={feed.loadingMore ? <ActivityIndicator style={styles.footer} color={theme.colors.primary} /> : null}
        renderSectionHeader={({ section }) => (
          <Text style={[typography.footnote, styles.day, { color: theme.colors.textMuted }]}>{dayTitle(section.date)}</Text>
        )}
        renderItem={({ item, index, section }) => (
          <MovementRow tx={item} category={categoryName(item.categoryId)} isFirst={index === 0} isLast={index === section.data.length - 1} onPress={open} onConfirm={(tx) => void confirm(tx)} />
        )}
      />
      <TransactionForm visible={sheet === "tx"} onClose={() => setSheet(null)} onSaved={onSaved} accounts={refs.data?.accounts ?? []} categories={refs.data?.categories ?? []} editing={editing} />
      <TransferForm visible={sheet === "transfer"} onClose={() => setSheet(null)} onSaved={onSaved} accounts={refs.data?.accounts ?? []} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  day: { marginLeft: spacing.xxl + 4, marginTop: spacing.xl, marginBottom: 6, textTransform: "capitalize" },
  empty: { textAlign: "center", paddingVertical: 48, paddingHorizontal: spacing.xxl },
  footer: { paddingVertical: spacing.xl },
});
