import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/Card";
import { isIsoDate, today } from "@/lib/dates";
import { formatAmount } from "@/lib/formatAmount";
import { countPeriods, installment, type GoalFrequency } from "@/lib/goalPlan";
import { useTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme";

interface InstallmentPreviewProps {
  remaining: number;
  currency: string;
  targetDate: string;
  frequency: GoalFrequency;
}

const PER_KEY: Record<GoalFrequency, string> = { weekly: "goals.perWeekly", twice_monthly: "goals.perTwiceMonthly", monthly: "goals.perMonthly" };

/** Local estimate ("you'd set aside X every month") computed before the goal exists server-side. */
export function InstallmentPreview({ remaining, currency, targetDate, frequency }: InstallmentPreviewProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const start = today();
  if (!(remaining > 0) || !isIsoDate(targetDate) || targetDate < start) return null;
  const periods = countPeriods(start, targetDate, frequency);
  const amount = installment(remaining, periods);
  if (amount == null) return null;
  return (
    <Card style={{ backgroundColor: theme.colors.fill, gap: 2 }}>
      <Text style={[typography.headline, { color: theme.colors.text }]}>
        {t("goals.preview", { amount: formatAmount(amount, currency), per: t(PER_KEY[frequency]) })}
      </Text>
      <Text style={[typography.footnote, { color: theme.colors.textMuted }]}>{t("goals.previewPeriods", { count: periods })}</Text>
    </Card>
  );
}
