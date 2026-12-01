import { useCallback, useRef } from "react";
import { useFocusEffect } from "expo-router";

/** Re-runs `reload` when the screen regains focus (skips the first focus — the initial load already ran). */
export function useReloadOnFocus(reload: () => Promise<void> | void) {
  const seen = useRef(false);
  useFocusEffect(useCallback(() => {
    if (seen.current) void reload();
    seen.current = true;
  }, [reload]));
}
