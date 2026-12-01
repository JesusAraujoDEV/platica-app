import { useRef } from "react";
import { Animated, RefreshControl, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/theme/ThemeContext";
import { spacing, typography } from "@/theme";
import { BackLink } from "./BackLink";
import { LargeTitle } from "./LargeTitle";

interface ScreenProps {
  title: string;
  /** Header accessory (e.g. a HeaderButton), shown next to the large title. */
  right?: React.ReactNode;
  /** Shows an iOS "‹ Back" link above the title (pushed screens have no native header here). */
  back?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  children: React.ReactNode;
}

const COLLAPSE_AT = 44;
const FADE_RANGE = 12;

/** Grouped-background screen with an iOS large title that collapses into a compact top bar on scroll. */
export function Screen({ title, right, back, refreshing = false, onRefresh, children }: ScreenProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const scrollY = useRef(new Animated.Value(0)).current;
  const barOpacity = scrollY.interpolate({ inputRange: [COLLAPSE_AT - FADE_RANGE, COLLAPSE_AT], outputRange: [0, 1], extrapolate: "clamp" });
  const onScroll = Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true });
  const refresh = onRefresh
    ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} progressViewOffset={insets.top} />
    : undefined;

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.xxl * 2 }}
        refreshControl={refresh}
        keyboardShouldPersistTaps="handled"
      >
        {back ? <BackLink /> : null}
        <LargeTitle title={title} right={right} />
        {children}
      </Animated.ScrollView>
      <Animated.View
        pointerEvents="none"
        style={[styles.bar, { paddingTop: insets.top, backgroundColor: theme.colors.background, borderBottomColor: theme.colors.surfaceBorder, opacity: barOpacity }]}
      >
        <Text style={[typography.headline, { color: theme.colors.text }]} numberOfLines={1}>{title}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bar: {
    position: "absolute", top: 0, left: 0, right: 0, alignItems: "center", justifyContent: "center",
    paddingBottom: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
