import { Alert, Platform } from "react-native";
import i18n from "@/i18n";
import { hasNotificationPermission, requestNotificationPermission } from "./notificationPermission";
import { markPermissionAsked, setRemindersEnabled, wasPermissionAsked } from "./remindersSetting";

function explain(): Promise<boolean> {
  return new Promise((resolve) => {
    Alert.alert(i18n.t("reminders.askTitle"), i18n.t("reminders.askBody"), [
      { text: i18n.t("reminders.askNo"), style: "cancel", onPress: () => resolve(false) },
      { text: i18n.t("reminders.askYes"), onPress: () => resolve(true) },
    ], { cancelable: true, onDismiss: () => resolve(false) });
  });
}

/**
 * One gentle in-app explanation before the OS dialog, once per install. "Not now" or an OS denial
 * just turns the Ajustes toggle off — no nagging; the person can re-enable it there.
 */
export async function askPermissionOnce(): Promise<void> {
  if (Platform.OS === "web" || (await wasPermissionAsked())) return;
  await markPermissionAsked();
  if (await hasNotificationPermission()) return;
  const granted = (await explain()) && (await requestNotificationPermission());
  if (!granted) await setRemindersEnabled(false);
}
