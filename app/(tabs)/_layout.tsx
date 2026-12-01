import { StyleSheet, type ColorValue } from "react-native";
import { Tabs } from "expo-router";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeContext";

type IoniconsName = React.ComponentProps<typeof Ionicons>["name"];

export default function TabsLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const tabIcon = (name: IoniconsName, active: IoniconsName) => ({ focused, color }: { focused: boolean; color: ColorValue }) => (
    <Ionicons name={focused ? active : name} size={25} color={color} />
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.tabBarActive,
        tabBarInactiveTintColor: theme.colors.tabBarInactive,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "500" },
        tabBarStyle: { backgroundColor: theme.colors.tabBar, borderTopColor: theme.colors.tabBarBorder, borderTopWidth: StyleSheet.hairlineWidth, elevation: 0 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t("nav.dashboard"), tabBarIcon: tabIcon("home-outline", "home") }} />
      <Tabs.Screen name="transactions" options={{ title: t("nav.transactions"), tabBarIcon: tabIcon("list-outline", "list") }} />
      <Tabs.Screen name="goals" options={{ title: t("nav.goals"), tabBarIcon: tabIcon("flag-outline", "flag") }} />
      <Tabs.Screen name="debts" options={{ title: t("nav.debts"), tabBarIcon: tabIcon("receipt-outline", "receipt") }} />
      <Tabs.Screen name="profile" options={{ title: t("nav.settings"), tabBarIcon: tabIcon("settings-outline", "settings") }} />
      {/* Accounts stays routable (Home "Ver cuentas", Ajustes) but off the bar: balances already live on Home. */}
      <Tabs.Screen name="accounts" options={{ href: null }} />
    </Tabs>
  );
}
