import { useEffect, useState } from "react";
import { Modal, View, Text, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { SegmentedToggle } from "@/components/ui/SegmentedToggle";
import { createCategory, type Category, type CategoryType } from "@/services/categories";
import { useTheme } from "@/theme/ThemeContext";
import { radius, spacing, typography } from "@/theme";

interface QuickCategoryDialogProps {
  visible: boolean;
  /** Preset type; when omitted the dialog shows an income/expense toggle. */
  type?: CategoryType;
  onClose: () => void;
  onCreated: (category: Category) => void;
}

// Same default as CategoryForm when no color is given.
const DEFAULT_COLOR = "#64748b";

/** Minimal "new category" form opened from a category picker: name only, type preset by the caller. */
export function QuickCategoryDialog({ visible, type, onClose, onCreated }: QuickCategoryDialogProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [name, setName] = useState("");
  const [chosenType, setChosenType] = useState<CategoryType>(type ?? "expense");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setName("");
    setError(null);
    setChosenType(type ?? "expense");
  }, [visible, type]);

  async function save() {
    if (!name.trim()) return setError(t("categories.nameRequired"));
    setSaving(true);
    setError(null);
    try {
      const apiType = chosenType === "income" ? "ingreso" : "gasto";
      onCreated(await createCategory({ name: name.trim(), type: apiType, color: DEFAULT_COLOR, colorName: "" }));
    } catch (e) {
      setError(e instanceof Error ? e.message : t("common.error"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView style={[styles.backdrop, { backgroundColor: theme.colors.backdrop }]} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={[styles.panel, { backgroundColor: theme.colors.background }]}>
          <Text style={[typography.headline, styles.title, { color: theme.colors.text }]}>{t("categories.newTitle")}</Text>
          <TextField
            label={t("categories.name")}
            placeholder={t("categories.namePlaceholder")}
            value={name}
            onChangeText={setName}
            error={error}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={() => void save()}
          />
          {type ? null : (
            <SegmentedToggle
              value={chosenType}
              onChange={setChosenType}
              options={[
                { label: t("categories.income"), value: "income" },
                { label: t("categories.expense"), value: "expense" },
              ]}
            />
          )}
          <Button title={t("common.save")} onPress={() => void save()} loading={saving} />
          <Button title={t("common.cancel")} variant="ghost" onPress={onClose} disabled={saving} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: "center", padding: spacing.xxl },
  panel: { borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  title: { textAlign: "center" },
});
