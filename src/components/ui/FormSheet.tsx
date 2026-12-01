import { Modal, View, Text, ScrollView, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface FormSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

/** The BottomSheet: RN Modal sliding up, rounded top, grabber, "Cancel" + centered title bar, scrollable body. */
export function FormSheet({ visible, onClose, title, children }: FormSheetProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={[styles.backdrop, { backgroundColor: theme.colors.backdrop }]}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} accessibilityLabel={t("common.close")} />
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={[styles.sheet, { backgroundColor: theme.colors.background, paddingBottom: insets.bottom + spacing.lg }]}>
            <View style={[styles.grabber, { backgroundColor: theme.colors.textTertiary }]} />
            <View style={styles.header}>
              <TouchableOpacity onPress={onClose} accessibilityRole="button" hitSlop={12} style={styles.side}>
                <Text style={[typography.body, { color: theme.colors.primary }]} numberOfLines={1}>{t("common.cancel")}</Text>
              </TouchableOpacity>
              <Text style={[typography.headline, styles.title, { color: theme.colors.text }]} numberOfLines={1}>{title}</Text>
              <View style={styles.side} />
            </View>
            <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              {children}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: "flex-end" },
  dismissArea: { flex: 1 },
  sheet: { borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, maxHeight: "92%" },
  grabber: { alignSelf: "center", width: 36, height: 5, borderRadius: 3, marginTop: 6, opacity: 0.6 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.md },
  // Sides size to the Cancel label and never shrink; the title takes what's left and ellipsizes.
  side: { minWidth: 80, flexShrink: 0 },
  title: { flex: 1, minWidth: 0, textAlign: "center", marginHorizontal: spacing.sm },
  body: { padding: spacing.lg, gap: spacing.lg },
});
