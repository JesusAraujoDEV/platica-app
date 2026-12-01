import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";

const goBack = () => (router.canGoBack() ? router.back() : router.replace("/"));

/** iOS-style "‹ Atrás" link for pushed screens. */
export function BackLink() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={goBack} style={styles.row} hitSlop={12} accessibilityRole="button">
      <Ionicons name="chevron-back" size={24} color={theme.colors.primary} />
      <Text style={[typography.body, { color: theme.colors.primary }]}>{t("common.back")}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", marginLeft: spacing.sm, marginBottom: spacing.xs } });
