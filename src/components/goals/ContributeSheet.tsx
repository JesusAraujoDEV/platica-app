import { useEffect, useState } from "react";
import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import { AmountInput } from "@/components/ui/AmountInput";
import { Button } from "@/components/ui/Button";
import { DateChips } from "@/components/ui/DateChips";
import { FormSheet } from "@/components/ui/FormSheet";
import { TextField } from "@/components/ui/TextField";
import { isIsoDate, today } from "@/lib/dates";
import { currencyLabel } from "@/lib/formatAmount";
import { parseAmount } from "@/lib/parseAmount";
import type { ContributionPayload } from "@/services/savingsGoals";
import { useTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme";

interface ContributeSheetProps {
  visible: boolean;
  currency: string;
  /** Prefills the amount with the suggested installment. */
  suggested: number | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (payload: ContributionPayload) => void;
}

export function ContributeSheet({ visible, currency, suggested, submitting, onClose, onSubmit }: ContributeSheetProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today());
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) return;
    setAmount(suggested ? String(suggested).replace(".", ",") : "");
    setDate(today());
    setNote("");
    setError(null);
  }, [visible, suggested]);

  function submit() {
    const value = parseAmount(amount);
    if (!(value > 0)) return setError(t("goals.errAmount"));
    if (!isIsoDate(date)) return setError(t("charge.errDate"));
    onSubmit({ amount: value, date, ...(note.trim() ? { note: note.trim() } : {}) });
  }

  return (
    <FormSheet visible={visible} onClose={onClose} title={t("goals.contribute")}>
      <AmountInput value={amount} onChangeText={setAmount} currency={currencyLabel(currency)} color={theme.colors.primary} accessibilityLabel={t("goals.amount")} />
      <DateChips label={t("transactions.date")} value={date} onChange={setDate} />
      <TextField label={t("goals.note")} value={note} onChangeText={setNote} />
      {error ? <Text style={[typography.footnote, { color: theme.colors.destructive }]}>{error}</Text> : null}
      <Button title={t("goals.contribute")} onPress={submit} loading={submitting} />
    </FormSheet>
  );
}
