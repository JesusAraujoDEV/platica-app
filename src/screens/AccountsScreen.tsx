import { useCallback, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Fab } from "@/components/ui/Fab";
import { FormSheet } from "@/components/ui/FormSheet";
import { RemoteState } from "@/components/RemoteState";
import { AccountForm, type AccountFormValues } from "@/components/accounts/AccountForm";
import { useRemoteData } from "@/hooks/useRemoteData";
import { createAccount, fetchAccounts, removeAccount, updateAccount, type Account } from "@/services/accounts";
import { useTheme } from "@/theme/ThemeContext";

export function AccountsScreen() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { data, loading, error, reload } = useRemoteData(useCallback(fetchAccounts, []));

  const [editing, setEditing] = useState<Account | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fail = (e: unknown) => Alert.alert(t("common.error"), e instanceof Error ? e.message : String(e));

  const open = (account: Account | null) => {
    setEditing(account);
    setFormOpen(true);
  };

  async function submit(values: AccountFormValues) {
    setSubmitting(true);
    try {
      if (editing) await updateAccount(editing.id, { name: values.name, currency: values.currency });
      else await createAccount(values);
      setFormOpen(false);
      await reload();
    } catch (e) {
      fail(e);
    } finally {
      setSubmitting(false);
    }
  }

  const confirmDelete = (account: Account) =>
    Alert.alert(t("accounts.deleteTitle"), t("accounts.deleteMessage"), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("common.delete"), style: "destructive", onPress: () => removeAccount(account.id).then(reload).catch(fail) },
    ]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <FlatList
        contentContainerStyle={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 96 }]}
        data={data ?? []}
        keyExtractor={(account) => account.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void reload()} tintColor={theme.colors.primary} />}
        ListHeaderComponent={<Text style={[styles.title, { color: theme.colors.text }]}>{t("accounts.title")}</Text>}
        ListEmptyComponent={loading || error
          ? <RemoteState loading={loading} error={error} onRetry={() => void reload()} />
          : <Text style={[styles.empty, { color: theme.colors.textMuted }]}>{t("accounts.empty")}</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} onPress={() => open(item)}>
            <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.name, { color: theme.colors.text }]}>{item.name}</Text>
                <Text style={{ color: theme.colors.textMuted }}>{item.type} · {item.currency}</Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={[styles.balance, { color: theme.colors.text }]}>{item.balance.toFixed(2)}</Text>
                <Text style={{ color: theme.colors.textMuted }}>{item.currency}</Text>
              </View>
              <TouchableOpacity onPress={() => confirmDelete(item)} hitSlop={12} accessibilityLabel={t("common.delete")} style={styles.deleteButton}>
                <Ionicons name="trash-outline" size={18} color={theme.colors.icon} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
      <Fab onPress={() => open(null)} />
      <FormSheet visible={formOpen} onClose={() => setFormOpen(false)} title={editing ? t("accounts.editTitle") : t("accounts.newTitle")}>
        <AccountForm key={editing?.id ?? "new"} initial={editing} submitting={submitting} onSubmit={submit} />
      </FormSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 24 },
  card: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderRadius: 12, padding: 16 },
  name: { fontSize: 17, fontWeight: "700", marginBottom: 4 },
  balance: { fontSize: 18, fontWeight: "700" },
  empty: { textAlign: "center", paddingVertical: 48, fontSize: 16 },
  deleteButton: { marginLeft: 12 },
});
