import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface ListRowProps {
  title: string;
  subtitle?: string;
  /** Trailing value: plain text or a node (e.g. <Money/>). */
  value?: React.ReactNode;
  icon?: keyof typeof Ionicons.glyphMap;
  /** Background of the rounded icon chip; defaults to the accent. */
  iconColor?: string;
  chevron?: boolean;
  destructive?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
}

/** Inset-grouped cell: icon chip, title/subtitle, trailing value and chevron. */
export function ListRow({ title, subtitle, value, icon, iconColor, chevron, destructive, onPress, onLongPress }: ListRowProps) {
  const { theme } = useTheme();
  const titleColor = destructive ? theme.colors.destructive : theme.colors.text;
  const trailing = typeof value === "string"
    ? <Text style={[typography.body, styles.value, { color: theme.colors.textMuted }]} numberOfLines={1}>{value}</Text>
    : value;
  return (
    <TouchableOpacity
      disabled={!onPress && !onLongPress}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.6}
      style={styles.row}
      accessibilityRole={onPress ? "button" : undefined}
    >
      {icon ? (
        <View style={[styles.chip, { backgroundColor: iconColor ?? theme.colors.primary }]}>
          <Ionicons name={icon} size={17} color={theme.colors.primaryForeground} />
        </View>
      ) : null}
      <View style={styles.texts}>
        <Text style={[typography.body, { color: titleColor }]} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={[typography.footnote, { color: theme.colors.textMuted }]} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {trailing}
      {chevron ? <Ionicons name="chevron-forward" size={18} color={theme.colors.textTertiary} /> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", minHeight: 50, paddingHorizontal: spacing.lg, paddingVertical: 10, gap: spacing.md },
  chip: { width: 30, height: 30, borderRadius: radius.sm - 3, alignItems: "center", justifyContent: "center" },
  texts: { flex: 1, gap: 2 },
  value: { maxWidth: "50%" },
});
