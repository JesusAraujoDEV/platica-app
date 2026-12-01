import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { GroupedList } from "@/components/ui/GroupedList";
import { ListRow } from "@/components/ui/ListRow";
import { shortDate, today } from "@/lib/dates";
import { formatAmount } from "@/lib/formatAmount";
import type { RecurringTransaction } from "@/services/recurring";
import { useTheme } from "@/theme/ThemeContext";

/** Fixed payments (active expense recurrences) due in the next 30 days. */
export function UpcomingSection({ items }: { items: RecurringTransaction[] }) {
  const { t, i18n } = useTranslation();
  const { theme } = useTheme();
  const now = today();
  const when = (iso: string) => (iso <= now ? t("common.today") : shortDate(iso, i18n.language));
  const open = () => router.push("/feature/subscriptions");
  return (
    <GroupedList header={t("home.upcoming")} footer={items.length ? undefined : t("home.upcomingEmpty")} separatorInset={58}>
      {items.map((r) => (
        <ListRow
          key={r.id}
          icon="calendar-outline"
          iconColor={r.next_date <= now ? theme.colors.destructive : theme.colors.warning}
          title={r.description || t("transactions.untitled")}
          subtitle={when(r.next_date)}
          value={formatAmount(r.amount, r.currency)}
          onPress={open}
        />
      ))}
    </GroupedList>
  );
}
