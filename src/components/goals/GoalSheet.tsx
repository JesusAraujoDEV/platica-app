import { useEffect, useState } from "react";
import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import { AmountInput } from "@/components/ui/AmountInput";
import { Button } from "@/components/ui/Button";
import { DateField } from "@/components/ui/DateField";
import { FormSheet } from "@/components/ui/FormSheet";
import { SegmentedToggle } from "@/components/ui/SegmentedToggle";
import { TextField } from "@/components/ui/TextField";
import { isIsoDate, today } from "@/lib/dates";
import { currencyLabel } from "@/lib/formatAmount";
import type { GoalFrequency } from "@/lib/goalPlan";
import { parseAmount } from "@/lib/parseAmount";
import type { SavingsGoal, SavingsGoalPayload } from "@/services/savingsGoals";
import { useTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme";
import { InstallmentPreview } from "./InstallmentPreview";

interface GoalSheetProps {
  visible: boolean;
  editing: SavingsGoal | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (payload: SavingsGoalPayload) => void;
}

const CURRENCIES = ["USD", "VES", "EUR"] as const;

/** Create/edit a savings goal; shows the per-period amount before saving. */
export function GoalSheet({ visible, editing, submitting, onClose, onSubmit }: GoalSheetProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<string>("USD");
  const [targetDate, setTargetDate] = useState("");
  const [frequency, setFrequency] = useState<GoalFrequency>("monthly");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) return;
    setName(editing?.name ?? "");
    setAmount(editing ? String(editing.target_amount).replace(".", ",") : "");
    setCurrency(editing?.currency ?? "USD");
    setTargetDate(editing?.target_date ?? "");
    setFrequency(editing?.frequency ?? "monthly");
    setError(null);
  }, [visible, editing]);

  const target = parseAmount(amount);
  function submit() {
    if (!name.trim()) return setError(t("goals.errName"));
    if (!(target > 0)) return setError(t("goals.errAmount"));
    if (!isIsoDate(targetDate) || targetDate < today()) return setError(t("goals.errDate"));
    onSubmit({ name: name.trim(), target_amount: target, currency, target_date: targetDate, frequency });
  }

  return (
    <FormSheet visible={visible} onClose={onClose} title={editing ? t("goals.edit") : t("goals.new")}>
      <TextField label={t("goals.name")} placeholder={t("goals.namePlaceholder")} value={name} onChangeText={setName} />
      <Text style={[typography.footnote, { color: theme.colors.textMuted, marginLeft: 16 }]}>{t("goals.target")}</Text>
      <AmountInput value={amount} onChangeText={setAmount} currency={currencyLabel(currency)} />
      <SegmentedToggle value={currency} onChange={setCurrency} options={CURRENCIES.map((c) => ({ label: currencyLabel(c), value: c }))} />
      <DateField label={t("goals.targetDate")} value={targetDate} onChange={setTargetDate} minimumDate={new Date()} />
      <Text style={[typography.footnote, { color: theme.colors.textMuted, marginLeft: 16 }]}>{t("goals.frequency")}</Text>
      <SegmentedToggle<GoalFrequency>
        value={frequency}
        onChange={setFrequency}
        options={[
          { label: t("goals.weekly"), value: "weekly" },
          { label: t("goals.twiceMonthly"), value: "twice_monthly" },
          { label: t("goals.monthly"), value: "monthly" },
        ]}
      />
      <InstallmentPreview remaining={(target || 0) - (editing?.saved_amount ?? 0)} currency={currency} targetDate={targetDate} frequency={frequency} />
      {error ? <Text style={[typography.footnote, { color: theme.colors.destructive }]}>{error}</Text> : null}
      <Button title={t("common.save")} onPress={submit} loading={submitting} />
    </FormSheet>
  );
}
