import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";
import { requestNotificationPermission } from "@/lib/reminders/notificationPermission";
import { getRemindersEnabled, setRemindersEnabled } from "@/lib/reminders/remindersSetting";
import { cancelReminders } from "@/lib/reminders/syncReminders";

/** Ajustes toggle. Off cancels everything; on asks the OS (if still allowed) and Home reschedules on next load. */
export function useRemindersSetting() {
  const { t } = useTranslation();
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    getRemindersEnabled().then(setEnabled, (e: unknown) => console.warn("[reminders] setting", e)); // keeps the default (on)
  }, []);

  const toggle = async (next: boolean) => {
    if (!next) {
      setEnabled(false);
      await setRemindersEnabled(false);
      await cancelReminders();
      return;
    }
    if (!(await requestNotificationPermission())) {
      Alert.alert(t("reminders.deniedTitle"), t("reminders.deniedBody"));
      return;
    }
    setEnabled(true);
    await setRemindersEnabled(true);
  };

  return { enabled, toggle };
}
