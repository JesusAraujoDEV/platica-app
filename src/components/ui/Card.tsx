import { View, StyleSheet, type ViewProps } from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing } from "@/theme";

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

/** Inset rounded surface on the grouped background (no border, no shadow — iOS grouped style). */
export function Card({ children, style, ...props }: CardProps) {
  const { theme } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface }, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, padding: spacing.lg },
});
