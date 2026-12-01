import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeContext";

interface HeaderButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}

/** Accent-tinted icon button for the large-title header (iOS bar button). */
export function HeaderButton({ icon, label, onPress }: HeaderButtonProps) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} hitSlop={12} accessibilityRole="button" accessibilityLabel={label}>
      <Ionicons name={icon} size={28} color={theme.colors.primary} />
    </TouchableOpacity>
  );
}
