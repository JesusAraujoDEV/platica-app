import * as SecureStore from "expo-secure-store";

// Same persistence mechanism as the display-currency preference (CurrencyContext).
const ENABLED_KEY = "platica.reminders.enabled";
const ASKED_KEY = "platica.reminders.asked";

/** On by default: only an explicit "0" turns reminders off. */
export async function getRemindersEnabled(): Promise<boolean> {
  return (await SecureStore.getItemAsync(ENABLED_KEY)) !== "0";
}

export async function setRemindersEnabled(enabled: boolean): Promise<void> {
  await SecureStore.setItemAsync(ENABLED_KEY, enabled ? "1" : "0");
}

/** The gentle permission prompt is shown once per install. */
export async function wasPermissionAsked(): Promise<boolean> {
  return (await SecureStore.getItemAsync(ASKED_KEY)) === "1";
}

export async function markPermissionAsked(): Promise<void> {
  await SecureStore.setItemAsync(ASKED_KEY, "1");
}
