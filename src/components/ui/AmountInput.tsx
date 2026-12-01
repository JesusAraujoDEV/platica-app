import { StyleSheet, Text, TextInput, View } from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";

interface AmountInputProps {
  value: string;
  onChangeText: (value: string) => void;
  /** Currency symbol/code shown beside the number (e.g. "$", "Bs"). */
  currency?: string;
  color?: string;
  autoFocus?: boolean;
  accessibilityLabel?: string;
}

/** Big centered numeric entry, the focal point of money sheets. */
export function AmountInput({ value, onChangeText, currency, color, autoFocus, accessibilityLabel }: AmountInputProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.row}>
      {currency ? <Text style={[typography.title, { color: theme.colors.textMuted }]}>{currency}</Text> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="decimal-pad"
        placeholder="0"
        placeholderTextColor={theme.colors.textTertiary}
        autoFocus={autoFocus}
        accessibilityLabel={accessibilityLabel}
        style={[typography.amount, styles.input, { color: color ?? theme.colors.text }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm, paddingVertical: spacing.sm },
  input: { minWidth: 80, textAlign: "center", padding: 0 },
});
