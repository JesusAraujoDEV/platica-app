import { useEffect, useRef } from "react";
import { AppState } from "react-native";
import { askPermissionOnce } from "@/lib/reminders/askPermissionOnce";
import { syncReminders } from "@/lib/reminders/syncReminders";
import type { HomeData } from "@/services/home";

const warn = (e: unknown) => console.warn("[reminders]", e instanceof Error ? e.message : e);

/** Rebuilds local reminders from Home's data on every load and whenever the app returns to the foreground. */
export function useReminders(data: HomeData | null) {
  const latest = useRef(data);
  latest.current = data;

  useEffect(() => {
    if (!data) return;
    askPermissionOnce()
      .then(() => syncReminders(data.fixed, data.goals ?? []))
      .catch(warn);
  }, [data]);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      const d = latest.current;
      if (state === "active" && d) syncReminders(d.fixed, d.goals ?? []).catch(warn);
    });
    return () => sub.remove();
  }, []);
}
