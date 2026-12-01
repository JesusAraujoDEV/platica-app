import { Platform, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import { addDays, today } from "@/lib/dates";
import { openDatePicker } from "@/lib/openDatePicker";
import { spacing } from "@/theme";
import { DateField } from "./DateField";
import { SegmentedToggle } from "./SegmentedToggle";

interface DateChipsProps {
  label: string;
  value: string;
  onChange: (iso: string) => void;
}

type Quick = "today" | "yesterday" | "other";

/** Hoy / Ayer in one tap; "Otra fecha" opens the native calendar. The field below shows the chosen day in words. */
export function DateChips({ label, value, onChange }: DateChipsProps) {
  const { t } = useTranslation();
  const now = today();
  const yesterday = addDays(now, -1);
  const quick: Quick = value === now ? "today" : value === yesterday ? "yesterday" : "other";
  const pick = (q: Quick) => {
    if (q === "today") onChange(now);
    if (q === "yesterday") onChange(yesterday);
    // iOS/web: the field below is the picker itself.
    if (q === "other" && Platform.OS === "android") openDatePicker(value, onChange);
  };
  return (
    <View style={styles.wrap}>
      <DateField label={label} value={value} onChange={onChange} />
      <SegmentedToggle<Quick>
        value={quick}
        onChange={pick}
        options={[
          { label: t("common.today"), value: "today" },
          { label: t("common.yesterday"), value: "yesterday" },
          { label: t("common.otherDate"), value: "other" },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({ wrap: { gap: spacing.sm } });
