import { Text } from "react-native";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { GroupedList } from "@/components/ui/GroupedList";
import { ListRow } from "@/components/ui/ListRow";
import { formatAmount } from "@/lib/formatAmount";
import { useTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme";

const CURRENCY_ICON = { VES: "cash-outline", USD: "logo-usd", EUR: "logo-euro" } as const;

/** Money held per account currency — Bs and $ are never summed into one number. */
export function BalancesSection({ balances }: { balances: Record<string, number> }) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const currencies = Object.keys(balances);
  return (
    <GroupedList header={t("home.balances")} footer={currencies.length ? undefined : t("home.noAccounts")} separatorInset={58}>
      {currencies.map((cur) => (
        <ListRow
          key={cur}
          icon={CURRENCY_ICON[cur as keyof typeof CURRENCY_ICON] ?? "wallet-outline"}
          title={t(`home.currency${cur}`, { defaultValue: cur })}
          value={<Text style={[typography.headline, { color: theme.colors.text }]}>{formatAmount(balances[cur], cur)}</Text>}
        />
      ))}
      <ListRow key="accounts" title={t("home.seeAccounts")} icon="wallet-outline" iconColor={theme.colors.textTertiary} chevron onPress={() => router.push("/accounts")} />
    </GroupedList>
  );
}
