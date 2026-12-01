import { View, Text, TextInput, StyleSheet, type TextInputProps } from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string | null;
}

/** Filled iOS-style text field on the grouped background. */
export function TextField({ label, error, style, ...props }: TextFieldProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      {label ? <Text style={[typography.footnote, styles.label, { color: theme.colors.textMuted }]}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={theme.colors.textTertiary}
        accessibilityLabel={label}
        style={[
          typography.body,
          styles.input,
          { color: theme.colors.text, backgroundColor: theme.colors.surface, borderColor: error ? theme.colors.destructive : "transparent" },
          style,
        ]}
        {...props}
      />
      {error ? <Text style={[typography.footnote, { color: theme.colors.destructive }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { marginLeft: spacing.lg },
  input: { borderRadius: radius.sm, borderWidth: 1, paddingVertical: spacing.md, paddingHorizontal: spacing.lg, minHeight: 48 },
});
