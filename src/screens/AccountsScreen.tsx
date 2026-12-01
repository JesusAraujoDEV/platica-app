import { useState } from "react";
import { Alert, Text } from "react-native";
import { useTranslation } from "react-i18next";
import { AccountForm, type AccountFormValues } from "@/components/accounts/AccountForm";
import { RemoteState } from "@/components/RemoteState";
import { Button } from "@/components/ui/Button";
import { FormSheet } from "@/components/ui/FormSheet";
import { GroupedList } from "@/components/ui/GroupedList";
import { HeaderButton } from "@/components/ui/HeaderButton";
import { ListRow } from "@/components/ui/ListRow";
import { Screen } from "@/components/ui/Screen";
import { useRemoteData } from "@/hooks/useRemoteData";
import { formatAmount } from "@/lib/formatAmount";
import { createAccount, fetchAccounts, removeAccount, updateAccount, type Account } from "@/services/accounts";
import { useTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme";

// Other backend types (e.g. meta_ahorro) show their raw name; they are plain accounts here.
const TYPE_KEY: Record<string, string> = { efectivo: "accounts.typeEfectivo", ahorros: "accounts.typeAhorros" };

function byCurrency(accounts: Account[]): [string, Account[]][] {
  const map = new Map<string, Account[]>();
  accounts.forEach((a) => map.set(a.currency, [...(map.get(a.currency) ?? []), a]));
  return [...map.entries()];
}

export function AccountsScreen() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { data, loading, error, reload } = useRemoteData(fetchAccounts);
  const [editing, setEditing] = useState<Account | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fail = (e: unknown) => Alert.alert(t("common.error"), e instanceof Error ? e.message : String(e));
  const open = (account: Account | null) => { setEditing(account); setFormOpen(true); };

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
      { text: t("common.delete"), style: "destructive", onPress: () => removeAccount(account.id).then(() => { setFormOpen(false); return reload(); }).catch(fail) },
    ]);

  const groups = byCurrency(data ?? []);
  return (
    <>
      <Screen
        title={t("accounts.title")}
        back
        right={<HeaderButton icon="add-circle" label={t("accounts.newTitle")} onPress={() => open(null)} />}
        refreshing={loading && !!data}
        onRefresh={() => void reload()}
      >
        {!data ? <RemoteState loading={loading} error={error} onRetry={() => void reload()} /> : null}
        {data && !data.length ? <GroupedList footer={t("accounts.empty")}>{null}</GroupedList> : null}
        {groups.map(([cur, list]) => (
          <GroupedList
            key={cur}
            header={t(`home.currency${cur}`, { defaultValue: cur })}
            footer={`${t("accounts.total")}: ${formatAmount(list.reduce((s, a) => s + a.balance, 0), cur)}`}
          >
            {list.map((a) => (
              <ListRow
                key={a.id}
                title={a.name}
                subtitle={TYPE_KEY[a.type] ? t(TYPE_KEY[a.type]) : a.type}
                value={<Text style={[typography.headline, { color: theme.colors.text }]}>{formatAmount(a.balance, a.currency)}</Text>}
                chevron
                onPress={() => open(a)}
              />
            ))}
          </GroupedList>
        ))}
      </Screen>
      <FormSheet visible={formOpen} onClose={() => setFormOpen(false)} title={editing ? t("accounts.editTitle") : t("accounts.newTitle")}>
        <AccountForm key={editing?.id ?? "new"} initial={editing} submitting={submitting} onSubmit={submit} />
        {editing ? <Button title={t("accounts.deleteAccount")} variant="destructive" onPress={() => confirmDelete(editing)} /> : null}
      </FormSheet>
    </>
  );
}
