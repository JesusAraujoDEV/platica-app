import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useReloadOnFocus } from "@/hooks/useReloadOnFocus";
import { useReminders } from "@/hooks/useReminders";
import { useAuth } from "@/auth/AuthContext";
import { ChargeSheet } from "@/components/consultation/ChargeSheet";
import { BalancesSection } from "@/components/home/BalancesSection";
import { ChargeCallout } from "@/components/home/ChargeCallout";
import { GoalsSection } from "@/components/home/GoalsSection";
import { MonthSection } from "@/components/home/MonthSection";
import { UpcomingSection } from "@/components/home/UpcomingSection";
import { RemoteState } from "@/components/RemoteState";
import { TransactionForm } from "@/components/transactions/TransactionForm";
import { Screen } from "@/components/ui/Screen";
import { useRemoteData } from "@/hooks/useRemoteData";
import { loadHome } from "@/services/home";

type Sheet = "charge" | "expense" | null;

export function HomeScreen() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { data, loading, error, reload } = useRemoteData(loadHome);
  useReloadOnFocus(reload);
  useReminders(data);
  const [sheet, setSheet] = useState<Sheet>(null);
  const firstName = (user?.name || user?.username || "").split(" ")[0];
  const title = firstName ? t("dashboard.greeting", { name: firstName }) : t("nav.dashboard");
  const close = () => setSheet(null);
  const saved = () => void reload();

  return (
    <>
      <Screen title={title} refreshing={loading && !!data} onRefresh={() => void reload()}>
        <ChargeCallout onCharge={() => setSheet("charge")} onExpense={() => setSheet("expense")} />
        {!data ? <RemoteState loading={loading} error={error} onRetry={() => void reload()} /> : null}
        {data ? (
          <>
            <BalancesSection balances={data.balances} />
            <MonthSection month={data.month} />
            <UpcomingSection items={data.upcoming} />
            <GoalsSection goals={data.goals} />
          </>
        ) : null}
      </Screen>
      <ChargeSheet visible={sheet === "charge"} onClose={close} onSaved={saved} accounts={data?.accounts ?? []} categories={data?.categories ?? []} />
      <TransactionForm
        visible={sheet === "expense"}
        onClose={close}
        onSaved={() => { close(); saved(); }}
        accounts={data?.accounts ?? []}
        categories={data?.categories ?? []}
        editing={null}
      />
    </>
  );
}
