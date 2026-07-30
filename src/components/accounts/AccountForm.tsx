import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Select, type SelectOption } from "@/components/ui/Select";
import type { Account, AccountCurrency } from "@/services/accounts";

export interface AccountFormValues {
  name: string;
  type: string;
  currency: AccountCurrency;
  balance: number;
}

interface AccountFormProps {
  initial?: Account | null;
  submitting?: boolean;
  onSubmit: (values: AccountFormValues) => void;
}

// type + balance are only set on create — the backend's updateAccountSchema has no
// `type` field, and the web app never edits balance post-creation (adjustments go
// through transactions instead). Mirror that: hide both fields when editing.
export function AccountForm({ initial, submitting, onSubmit }: AccountFormProps) {
  const { t } = useTranslation();
  const [name, setName] = useState(initial?.name ?? "");
  const [type, setType] = useState(initial?.type ?? "ahorros");
  const [currency, setCurrency] = useState<AccountCurrency>((initial?.currency as AccountCurrency) ?? "USD");
  const [balance, setBalance] = useState(initial ? String(initial.balance) : "");
  const [errors, setErrors] = useState<{ name?: string; balance?: string }>({});

  const typeOptions: SelectOption<string>[] = [
    { label: t("accounts.typeEfectivo"), value: "efectivo" },
    { label: t("accounts.typeAhorros"), value: "ahorros" },
  ];
  const currencyOptions: SelectOption<AccountCurrency>[] = [
    { label: t("accounts.usd"), value: "USD" },
    { label: t("accounts.ves"), value: "VES" },
  ];

  function submit() {
    const value = Number(balance);
    const next: { name?: string; balance?: string } = {};
    if (!name.trim()) next.name = t("form.required");
    if (!initial && (!balance || Number.isNaN(value))) next.balance = t("form.invalidNumber");
    setErrors(next);
    if (next.name || next.balance) return;
    onSubmit({ name: name.trim(), type, currency, balance: initial ? initial.balance : value });
  }

  return (
    <View style={styles.form}>
      <TextField label={t("accounts.accountName")} value={name} onChangeText={setName} error={errors.name} />
      {!initial ? (
        <Select label={t("form.type")} options={typeOptions} value={type} onChange={setType} />
      ) : null}
      <Select label={t("form.currency")} options={currencyOptions} value={currency} onChange={setCurrency} />
      {!initial ? (
        <TextField
          label={t("accounts.balance")}
          keyboardType="decimal-pad"
          value={balance}
          onChangeText={setBalance}
          placeholder="0.00"
          error={errors.balance}
        />
      ) : null}
      <Button title={t("common.save")} onPress={submit} loading={submitting} />
    </View>
  );
}

const styles = StyleSheet.create({ form: { gap: 16 } });
