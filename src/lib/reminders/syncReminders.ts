import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import i18n from "@/i18n";
import { formatAmount } from "@/lib/formatAmount";
import type { RecurringTransaction } from "@/services/recurring";
import type { SavingsGoal } from "@/services/savingsGoals";
import { CHANNEL_ID, ensureChannel, hasNotificationPermission } from "./notificationPermission";
import { pickReminders, type Reminder } from "./pickReminders";
import { getRemindersEnabled } from "./remindersSetting";

function content(r: Reminder): Notifications.NotificationContentInput {
  const vars = { name: r.name || i18n.t("transactions.untitled"), amount: formatAmount(r.amount, r.currency) };
  return {
    title: i18n.t(r.kind === "fixed" ? "reminders.fixedTitle" : "reminders.goalTitle"),
    body: i18n.t(r.kind === "fixed" ? "reminders.fixedBody" : "reminders.goalBody", vars),
    data: { url: r.url },
  };
}

/** Wipes every reminder the app scheduled. The app schedules nothing else, so "all" is safe. */
export async function cancelReminders(): Promise<void> {
  if (Platform.OS === "web") return;
  await Notifications.cancelAllScheduledNotificationsAsync();
}

async function rebuild(fixed: RecurringTransaction[], goals: SavingsGoal[]): Promise<void> {
  await cancelReminders();
  if (!(await getRemindersEnabled()) || !(await hasNotificationPermission())) return;
  await ensureChannel();
  for (const r of pickReminders(fixed, goals)) {
    await Notifications.scheduleNotificationAsync({
      content: content(r),
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: r.at, channelId: CHANNEL_ID },
    });
  }
}

let running: Promise<void> = Promise.resolve();

/** Cancel-and-rebuild, serialized so a Home load and a foreground event can't interleave into duplicates. */
export function syncReminders(fixed: RecurringTransaction[], goals: SavingsGoal[]): Promise<void> {
  if (Platform.OS === "web") return Promise.resolve();
  const next = running.then(() => rebuild(fixed, goals));
  running = next.catch(() => undefined); // the caller gets `next` and surfaces the error; the chain just keeps going
  return next;
}
