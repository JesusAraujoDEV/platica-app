import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";

interface LargeTitleProps {
  title: string;
  right?: React.ReactNode;
}

/** iOS large navigation title (34/bold) with an optional trailing accessory. */
export function LargeTitle({ title, right }: LargeTitleProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.row}>
      <Text style={[typography.largeTitle, styles.title, { color: theme.colors.text }]} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
      {right ? <View style={styles.right}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: spacing.xl, marginBottom: spacing.md, minHeight: 48 },
  title: { flex: 1 },
  right: { flexDirection: "row", alignItems: "center", gap: spacing.lg, marginLeft: spacing.md },
});
