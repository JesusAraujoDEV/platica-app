import { StyleSheet, TouchableOpacity, View } from "react-native";
import { accountLabel } from "@/lib/accountLabel";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { AmountInput } from "@/components/ui/AmountInput";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import type { DraftLine } from "@/hooks/useChargeForm";
import { currencyLabel } from "@/lib/formatAmount";
import type { Account } from "@/services/accounts";
import { useTheme } from "@/theme/ThemeContext";
import { spacing } from "@/theme";

interface ChargeLineRowProps {
  line: DraftLine;
  accounts: Account[];
  canRemove: boolean;
  onChange: (key: string, patch: Partial<DraftLine>) => void;
  onRemove: (key: string) => void;
}

/** One payment line: big amount in the chosen account's currency + where it went (cash, Zelle, Pago Móvil…). */
export function ChargeLineRow({ line, accounts, canRemove, onChange, onRemove }: ChargeLineRowProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const account = accounts.find((a) => a.id === line.accountId);
  return (
    <View style={styles.wrap}>
      <Card>
        {canRemove ? (
          <TouchableOpacity style={styles.remove} onPress={() => onRemove(line.key)} hitSlop={12} accessibilityLabel={t("charge.removeLine")}>
            <Ionicons name="close-circle" size={22} color={theme.colors.textTertiary} />
          </TouchableOpacity>
        ) : null}
        <AmountInput
          value={line.amount}
          onChangeText={(amount) => onChange(line.key, { amount })}
          currency={account ? currencyLabel(account.currency) : undefined}
          color={theme.colors.primary}
          accessibilityLabel={t("transactions.amount")}
        />
      </Card>
      <Select
        placeholder={t("charge.selectAccount")}
        value={line.accountId}
        onChange={(accountId) => onChange(line.key, { accountId })}
        options={accounts.map((a) => ({ label: accountLabel(a.name, currencyLabel(a.currency)), value: a.id }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  remove: { position: "absolute", top: spacing.sm, right: spacing.sm, zIndex: 1 },
});
