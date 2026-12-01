import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, type TouchableOpacityProps } from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import { radius, typography } from "@/theme";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  /** primary = filled accent (the PrimaryButton); tinted = soft accent; plain = text only. */
  variant?: "primary" | "tinted" | "outline" | "ghost" | "destructive";
  loading?: boolean;
}

/** iOS-style button: 50pt tall, 12 radius, 17/semibold label. */
export function Button({ title, variant = "primary", loading, style, disabled, ...props }: ButtonProps) {
  const { theme } = useTheme();
  const c = theme.colors;
  const bg = { primary: c.primary, tinted: c.fill, outline: "transparent", ghost: "transparent", destructive: c.fill }[variant];
  const fg = { primary: c.primaryForeground, tinted: c.primary, outline: c.primary, ghost: c.primary, destructive: c.destructive }[variant];

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: bg }, variant === "outline" && { borderWidth: 1, borderColor: c.surfaceBorder }, disabled && styles.disabled, style]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      accessibilityRole="button"
      {...props}
    >
      {loading ? <ActivityIndicator size="small" color={fg} /> : <Text style={[typography.headline, { color: fg }]}>{title}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: radius.md, minHeight: 50, paddingHorizontal: 20, alignItems: "center", justifyContent: "center" },
  disabled: { opacity: 0.4 },
});
