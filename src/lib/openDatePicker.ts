import { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { parseIsoDate, toIsoDate } from "@/lib/dates";

export interface DateLimits {
  minimumDate?: Date;
  maximumDate?: Date;
}

/** Android's native calendar dialog; resolves through `onPick` with a local YYYY-MM-DD only when the user confirms. */
export function openDatePicker(value: string, onPick: (iso: string) => void, limits: DateLimits = {}): void {
  DateTimePickerAndroid.open({
    value: value ? parseIsoDate(value) : new Date(),
    mode: "date",
    ...limits,
    onChange: (event, date) => {
      if (event.type === "set" && date) onPick(toIsoDate(date));
    },
  });
}
