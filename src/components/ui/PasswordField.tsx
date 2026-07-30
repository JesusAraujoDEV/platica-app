import { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View, type TextInputProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/theme/ThemeContext";

/** Password TextInput with a show/hide eye toggle. */
export function PasswordField(props: TextInputProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);

  return (
    <View style={[styles.row, { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder }]}>
      <TextInput
        {...props}
        secureTextEntry={!visible}
        style={[styles.input, { color: theme.colors.text }, props.style]}
        placeholderTextColor={props.placeholderTextColor ?? theme.colors.textMuted}
      />
      <TouchableOpacity
        onPress={() => setVisible((v) => !v)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={visible ? t("auth.hidePassword") : t("auth.showPassword")}
      >
        <Ionicons name={visible ? "eye-off-outline" : "eye-outline"} size={20} color={theme.colors.textMuted} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row", alignItems: "center", borderWidth: 1, borderRadius: 12,
    paddingHorizontal: 16, marginBottom: 16,
  },
  input: { flex: 1, paddingVertical: 14, fontSize: 16 },
});
