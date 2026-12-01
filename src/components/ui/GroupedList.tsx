import { Children, Fragment, isValidElement } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface GroupedListProps {
  header?: string;
  footer?: string;
  /** Leading inset of separators (54 aligns them with ListRow text when rows have icons). */
  separatorInset?: number;
  children: React.ReactNode;
}

const DEFAULT_INSET = 16;

/** iOS inset-grouped section: rounded container, hairline separators between rows, optional header/footer. */
export function GroupedList({ header, footer, separatorInset = DEFAULT_INSET, children }: GroupedListProps) {
  const { theme } = useTheme();
  const rows = Children.toArray(children).filter(isValidElement);
  return (
    <View style={styles.section}>
      {header ? <Text style={[typography.footnote, styles.header, { color: theme.colors.textMuted }]}>{header}</Text> : null}
      <View style={[styles.box, { backgroundColor: theme.colors.surface }]}>
        {rows.map((row, i) => (
          <Fragment key={row.key ?? i}>
            {i > 0 ? <View style={[styles.sep, { marginLeft: separatorInset, backgroundColor: theme.colors.surfaceBorder }]} /> : null}
            {row}
          </Fragment>
        ))}
      </View>
      {footer ? <Text style={[typography.footnote, styles.footer, { color: theme.colors.textMuted }]}>{footer}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginHorizontal: spacing.lg, marginBottom: spacing.xxl },
  header: { marginLeft: spacing.lg, marginBottom: 6 },
  footer: { marginHorizontal: spacing.lg, marginTop: 6 },
  box: { borderRadius: radius.md, overflow: "hidden" },
  sep: { height: StyleSheet.hairlineWidth },
});
