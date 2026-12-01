import { useState } from "react";
import { Alert, Platform, StyleSheet, Switch, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/auth/AuthContext";
import { CurrencySwitch } from "@/components/CurrencySwitch";
import { ChangePasswordSheet } from "@/components/profile/ChangePasswordSheet";
import { EditNameSheet } from "@/components/profile/EditNameSheet";
import { GroupedList } from "@/components/ui/GroupedList";
import { ListRow } from "@/components/ui/ListRow";
import { useRemindersSetting } from "@/hooks/useRemindersSetting";
import { Screen } from "@/components/ui/Screen";
import i18n, { SUPPORTED_LANGUAGES } from "@/i18n";
import { FEATURE_DEFINITIONS } from "@/services/finance";
import { useTheme } from "@/theme/ThemeContext";
import { spacing } from "@/theme";

type IconName = keyof typeof Ionicons.glyphMap;

// Debts has its own tab; everything else from the old "More" tab lives here.
const TOOLS = FEATURE_DEFINITIONS.filter((f) => f.slug !== "debts");
const ICON_INSET = 58;

/** "Ajustes": profile, appearance, tools (old "More" tab) and session. */
export function ProfileScreen() {
  const { t } = useTranslation();
  const { theme, mode, toggleTheme } = useTheme();
  const { user, logout, retry } = useAuth();
  const [sheet, setSheet] = useState<"password" | "name" | null>(null);
  const reminders = useRemindersSetting();
  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === i18n.language);

  const nextLanguage = () => {
    const i = SUPPORTED_LANGUAGES.findIndex((l) => l.code === i18n.language);
    void i18n.changeLanguage(SUPPORTED_LANGUAGES[(i + 1) % SUPPORTED_LANGUAGES.length].code);
  };
  const confirmLogout = () =>
    Alert.alert(t("profile.logout"), t("profile.logoutConfirm"), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("profile.logout"), style: "destructive", onPress: () => void logout() },
    ]);

  return (
    <Screen title={t("settings.title")}>
      <GroupedList>
        <ListRow key="me" icon="person" title={user?.name || user?.username || ""} subtitle={user?.email} chevron onPress={() => setSheet("name")} />
      </GroupedList>
      <GroupedList header={t("settings.appearance")} separatorInset={ICON_INSET}>
        <ListRow key="theme" icon={mode === "dark" ? "moon" : "sunny"} iconColor={theme.colors.warning} title={t("profile.theme")} value={mode === "dark" ? t("common.darkMode") : t("common.lightMode")} onPress={toggleTheme} />
        <ListRow key="lang" icon="language" iconColor={theme.colors.textMuted} title={t("profile.language")} value={currentLang?.label} onPress={nextLanguage} />
      </GroupedList>
      {Platform.OS !== "web" ? (
        <GroupedList footer={t("settings.remindersHint")}>
          <ListRow
            key="rem"
            icon="notifications"
            iconColor={theme.colors.destructive}
            title={t("settings.reminders")}
            value={<Switch value={reminders.enabled} onValueChange={(v) => reminders.toggle(v).catch((e: unknown) => console.warn("[reminders]", e))} trackColor={{ true: theme.colors.primary }} />}
          />
        </GroupedList>
      ) : null}
      <GroupedList header={t("settings.displayCurrency")}>
        <View key="cur" style={styles.currency}><CurrencySwitch /></View>
      </GroupedList>
      <GroupedList header={t("settings.tools")} separatorInset={ICON_INSET}>
        <ListRow key="accounts" icon="wallet-outline" title={t("settings.accounts")} chevron onPress={() => router.push("/accounts")} />
        {TOOLS.map((f) => (
          <ListRow key={f.slug} icon={f.icon as IconName} title={t(f.titleKey)} chevron onPress={() => router.push(`/feature/${f.slug}` as never)} />
        ))}
      </GroupedList>
      <GroupedList header={t("profile.account")} separatorInset={ICON_INSET}>
        <ListRow key="pwd" icon="lock-closed-outline" iconColor={theme.colors.textMuted} title={t("profile.changePassword")} chevron onPress={() => setSheet("password")} />
        <ListRow key="out" icon="log-out-outline" iconColor={theme.colors.destructive} title={t("profile.logout")} destructive onPress={confirmLogout} />
      </GroupedList>
      <ChangePasswordSheet visible={sheet === "password"} onClose={() => setSheet(null)} />
      <EditNameSheet visible={sheet === "name"} onClose={() => setSheet(null)} initialName={user?.name || user?.username || ""} onSaved={() => void retry()} />
    </Screen>
  );
}

const styles = StyleSheet.create({ currency: { padding: spacing.md } });
