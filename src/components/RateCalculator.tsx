import { useMemo, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { TextField } from "@/components/ui/TextField";
import { Select } from "@/components/ui/Select";
import { convertUsdToDisplay, DISPLAY_CURRENCIES, type DisplayCurrency } from "@/lib/displayCurrency";
import type { RateSnapshot } from "@/services/rates";
import { useTheme } from "@/theme/ThemeContext";

type CalcCurrency = "VES" | DisplayCurrency;

const ALL_CURRENCIES: { value: CalcCurrency; label: string }[] = [
  { value: "VES", label: "Bs" },
  ...DISPLAY_CURRENCIES.map((c) => ({ value: c.value, label: c.value })),
];

// Converts an amount in `from` to USD (the cross-rate hub), reusing the same
// vesPerX math convertUsdToDisplay already implements for the inverse direction.
function toUsd(amount: number, from: CalcCurrency, snap: RateSnapshot): number {
  if (from === "USD") return amount;
  if (from === "VES") return snap.vesPerUsd ? amount / snap.vesPerUsd : amount;
  const vesPerUnit = from === "EUR" ? snap.vesPerEur : snap.vesPerUsdt;
  return vesPerUnit ? amount * (vesPerUnit / snap.vesPerUsd) : amount;
}

function format(value: number, currency: CalcCurrency): string {
  const [whole, dec] = value.toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return currency === "VES" ? `${grouped}.${dec} Bs` : `${grouped}.${dec}`;
}

interface RateCalculatorProps {
  rate: RateSnapshot | null;
}

// Live currency converter for the Rates screen: type an amount in any of
// VES/USD/EUR/USDT and see it converted to the other three, recomputed on
// every keystroke. Uses the already-loaded rate snapshot — no extra fetch.
export function RateCalculator({ rate }: RateCalculatorProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [amountText, setAmountText] = useState("");
  const [from, setFrom] = useState<CalcCurrency>("VES");

  const results = useMemo(() => {
    if (!rate) return null;
    const amount = Number(amountText.replace(",", "."));
    if (!amountText || !Number.isFinite(amount)) return null;
    const usd = toUsd(amount, from, rate);
    return ALL_CURRENCIES.filter((c) => c.value !== from).map((c) => ({
      currency: c.value,
      value: c.value === "VES" ? usd * rate.vesPerUsd : convertUsdToDisplay(usd, c.value as DisplayCurrency, rate),
    }));
  }, [amountText, from, rate]);

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>{t("rates.calculator.title")}</Text>
      <View style={styles.row}>
        <View style={styles.amountField}>
          <TextField
            label={t("rates.calculator.amount")}
            keyboardType="decimal-pad"
            value={amountText}
            onChangeText={setAmountText}
            placeholder="0.00"
          />
        </View>
        <View style={styles.fromField}>
          <Select
            label={t("rates.calculator.from")}
            options={ALL_CURRENCIES}
            value={from}
            onChange={setFrom}
          />
        </View>
      </View>
      {!rate ? (
        <Text style={[styles.hint, { color: theme.colors.textMuted }]}>{t("rates.calculator.loading")}</Text>
      ) : !results ? (
        <Text style={[styles.hint, { color: theme.colors.textMuted }]}>{t("rates.calculator.hint")}</Text>
      ) : (
        <View style={styles.results}>
          {results.map(({ currency, value }) => (
            <View key={currency} style={styles.resultRow}>
              <Text style={[styles.resultKey, { color: theme.colors.textMuted }]}>{currency}</Text>
              <Text style={[styles.resultVal, { color: theme.colors.text }]}>{format(value, currency)}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 12, padding: 16, marginTop: 20 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  row: { flexDirection: "row", gap: 10 },
  amountField: { flex: 1.2 },
  fromField: { flex: 1 },
  hint: { fontSize: 13, marginTop: 12 },
  results: { marginTop: 14, gap: 4 },
  resultRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 6 },
  resultKey: { fontSize: 14, fontWeight: "700" },
  resultVal: { fontSize: 16, fontWeight: "600" },
});
