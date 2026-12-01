import { useEffect, useMemo, useState } from "react";
import { Alert, StyleSheet, Text } from "react-native";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { FormSheet } from "@/components/ui/FormSheet";
import { Select } from "@/components/ui/Select";
import { TextField } from "@/components/ui/TextField";
import { DateChips } from "@/components/ui/DateChips";
import { useChargeForm } from "@/hooks/useChargeForm";
import { formatAmount } from "@/lib/formatAmount";
import type { Account } from "@/services/accounts";
import type { Category } from "@/services/categories";
import type { ChargeResult } from "@/services/consultation";
import { useTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme";
import { ChargeLineRow } from "./ChargeLineRow";
import { defaultCategory } from "./defaultCategory";

interface ChargeSheetProps {
  visible: boolean;
  onClose: () => void;
  onSaved: () => void;
  accounts: Account[];
  categories: Category[];
}

/** "Cobro de consulta": several payment lines → one income transaction each. */
export function ChargeSheet({ visible, onClose, onSaved, accounts, categories }: ChargeSheetProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const form = useChargeForm(accounts);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const incomeOptions = useMemo(() => categories.filter((c) => c.type === "income" && !c.isSystem).map((c) => ({ label: c.name, value: c.id })), [categories]);

  useEffect(() => { if (visible) setCategoryId((id) => id ?? defaultCategory(categories)); }, [visible, categories]);

  function report(result: ChargeResult) {
    if (result.saved.length) onSaved();
    if (!result.failed.length) {
      Alert.alert(t("charge.saved"), t("charge.savedDetail", { count: result.saved.length }));
      form.reset();
      onClose();
      return;
    }
    const list = result.failed.map((f) => `• ${formatAmount(f.line.amount, f.line.currency)}: ${f.message}`).join("\n");
    Alert.alert(t("charge.partial", { saved: result.saved.length, total: result.saved.length + result.failed.length }), t("charge.partialDetail", { list }));
  }

  async function save() {
    setError(null);
    const outcome = await form.submit(categoryId, t("charge.defaultDescription"));
    if (typeof outcome === "string") return setError(t(outcome));
    report(outcome);
  }

  return (
    <FormSheet visible={visible} onClose={onClose} title={t("charge.title")}>
      <Text style={[typography.footnote, styles.label, { color: theme.colors.textMuted }]}>{t("charge.payments")}</Text>
      {form.lines.map((line) => (
        <ChargeLineRow key={line.key} line={line} accounts={accounts} canRemove={form.lines.length > 1} onChange={form.updateLine} onRemove={form.removeLine} />
      ))}
      <Button title={t("charge.addLine")} variant="tinted" onPress={form.addLine} />
      <DateChips label={t("charge.date")} value={form.date} onChange={form.setDate} />
      <TextField label={t("charge.note")} placeholder={t("charge.noteHint")} value={form.note} onChangeText={form.setNote} />
      <Select label={t("charge.category")} value={categoryId} onChange={setCategoryId} options={incomeOptions} placeholder={t("transactions.selectCategory")} />
      {error ? <Text style={[typography.footnote, { color: theme.colors.destructive }]}>{error}</Text> : null}
      <Button title={t("charge.save")} onPress={() => void save()} loading={form.busy} />
    </FormSheet>
  );
}

const styles = StyleSheet.create({ label: { marginLeft: 16, marginBottom: -8 } });
